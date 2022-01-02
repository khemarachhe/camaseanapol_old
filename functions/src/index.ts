import * as functions from 'firebase-functions';
import * as admin from "firebase-admin";
import { pushToArray, pushToObject, toDateKey } from './mapping.service';
import * as CryptoJS from 'crypto-js';
import { CONFIG } from './dummy';

const cors = require('cors')({ origin: true });
const corsHandler = cors;

admin.initializeApp({
    // ...functions.config().firebase,
    // credential: admin.credential.cert(serviceAccount),
});
const fdb = admin.firestore();
fdb.settings({ timestampsInSnapshots: true });


//The set method is use for encrypt the value.
export function setEncrypted(keys: any, value: any) {
    const key = CryptoJS.enc.Utf8.parse(keys);
    const iv = CryptoJS.enc.Utf8.parse(keys);
    const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(value.toString()), key,
        {
            keySize: 128 / 8,
            iv: iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7,
        });

    return encrypted.toString();
}

//The get method is use for decrypt the value.
export function getEncrypted(keys: any, value: any) {
    const key = CryptoJS.enc.Utf8.parse(keys);
    const iv = CryptoJS.enc.Utf8.parse(keys);
    const decrypted = CryptoJS.AES.decrypt(value, key, {
        keySize: 128 / 8,
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
    });

    return decrypted.toString(CryptoJS.enc.Utf8);
}

export const checkEncrypted = functions.https.onRequest(async (req, res) => {
    return corsHandler(req, res, () => {
        try {

            const encrypted = setEncrypted(CONFIG.eKey, 'password@123456777');
            const decrypted = getEncrypted(CONFIG.eKey, encrypted);

            console.log('Encrypted :' + encrypted);
            console.log('Decrypted :' + decrypted);

            return res.status(200).send({
                data: {
                    encrypted: encrypted,
                    decrypted: decrypted,
                }, code: 200, message: "Server no found11", success: false,
            })

        } catch (error) {

            return res.status(200).send({ data: null, error: error, code: 500, message: "Server no found11", success: false })
        }
    });
});

export const scanToSaveCard = functions.https.onRequest(async (req, res) => {
    return corsHandler(req, res, () => {
        try {

            const scan_code = req.query.scan_code;
            const db = admin.firestore();
            let returnData = null;

            const ref = db.collection("nfc_card").doc(`${scan_code}`);

            return admin.firestore().runTransaction(async transaction => {
                const cardDoc = await transaction.get(ref);
                const cardData = pushToObject(cardDoc)

                if (cardData) {

                    returnData = {
                        value: null,
                        code: 201,
                        message: "Card number is already exist.",
                    }

                    return returnData;

                } else {

                    const encryptedCard = setEncrypted(CONFIG.eKey, scan_code);
                    transaction.set(ref, {
                        key: scan_code,
                        eKey: encryptedCard,
                        create_date: new Date(),
                        create_date_key: toDateKey(new Date()),
                    })

                    returnData = {
                        value: encryptedCard,
                        code: 200,
                        message: "Add card successfully.",
                    }
                    return returnData;
                }
            })
                .then(data => {

                    return res.status(200).send({ data: data.value, error: null, code: data.code, message: data.message, success: true });
                }).catch(error => {

                    return res.status(200).send({ data: null, error: error, code: 500, message: "Server no found", success: false })
                })

        } catch (error) {

            return res.status(200).send({ data: null, error: error, code: 500, message: "Server no found11", success: false })
        }
    });
});

export const scanConnectCard = functions.https.onRequest(async (req, res) => {
    return corsHandler(req, res, () => {
        try {

            const scan_code = req.query.scan_code;
            const db = admin.firestore();
            let returnData = null;

            const userKey = "lq9tNpiqwXQqnGz29dN0ox5mGLt1"
            const userRef = db.collection("users").doc(userKey);
            const audiencesRef = db.collection("audiences")

            const cardRef = db.collection("nfc_card");

            return admin.firestore().runTransaction(async transaction => {
                const userDoc = await transaction.get(userRef);
                const userData = pushToObject(userDoc)

                const encrypted = setEncrypted(CONFIG.eKey, scan_code);
                const cardDoc = await transaction.get(cardRef.where("eKey", "==", encrypted));
                const cardData = pushToArray(cardDoc)

                if (cardData && cardData.length > 0) {

                    if (userData.nfc_profile && userData.nfc_profile.key) {
                        const audiencesDoc = await transaction.get(audiencesRef.doc(userData.nfc_profile.key));
                        const audiencesData = pushToObject(audiencesDoc)
                        if (audiencesData && !audiencesData.is_connected) {

                            const nfcProfile = {
                                ...userData.nfc_profile,
                                is_connected: true,
                                card_not_valid: false,
                            }

                            transaction.update(userRef, {
                                nfc_profile: nfcProfile,
                            })

                            transaction.update(audiencesRef.doc(userData.nfc_profile.key), {
                                is_connected: true,
                                card_not_valid: false,
                                nfc_card_key: encrypted,
                                connected_date: new Date(),
                                connected_date_key: toDateKey(new Date()),
                            })

                            returnData = {
                                value: nfcProfile,
                                code: 200,
                                message: "Valid Audience",
                            }

                            return returnData;
                        } else {

                            returnData = {
                                value: userData.nfc_profile,
                                code: 200,
                                message: "Card is already connected.",
                            }
                            return returnData;
                        }

                    } else {

                        returnData = {
                            value: null,
                            code: 201,
                            message: "No data valid",
                        }
                        return returnData;
                    }

                } else {

                    const nfcProfile = {
                        ...userData.nfc_profile,
                        is_connected: false,
                        card_not_valid: true,
                    }

                    transaction.update(userRef, {
                        nfc_profile: nfcProfile,
                    })

                    returnData = {
                        value: null,
                        code: 201,
                        message: "Card is not valid",
                    }
                    return returnData;
                }
            })
                .then(data => {

                    return res.status(200).send({ data: data.value, error: null, code: data.code, message: data.message, success: true });
                }).catch(error => {

                    return res.status(200).send({ data: null, error: error, code: 500, message: "Server no found", success: false })
                })

        } catch (error) {

            return res.status(200).send({ data: null, error: error, code: 500, message: "Server no found11", success: false })
        }
    });
});

export const scanCardCheckIn = functions.https.onRequest(async (req, res) => {
    return corsHandler(req, res, () => {
        try {

            const scan_code = req.query.scan_code;
            const device_id = req.query.device_id;
            const db = admin.firestore();
            let returnData = null;

            const userRef = db.collection("users");
            const audiencesRef = db.collection("audiences")

            return admin.firestore().runTransaction(async transaction => {
                const userDoc = await transaction.get(userRef.where("deviceName", "==", device_id));
                const userData = pushToArray(userDoc)

                const encrypted = setEncrypted(CONFIG.eKey, scan_code);
                const audienceDoc = await transaction.get(audiencesRef.where("nfc_card_key", "==", encrypted));
                const audienceData = pushToArray(audienceDoc)

                if (userData && userData.length === 0) {

                    returnData = {
                        value: null,
                        code: 201,
                        message: "Gate is not valid",
                    }

                    return returnData;
                }

                if (userData && userData.length > 0 && audienceData && audienceData.length === 0) {

                    const userItem = userData[0];
                    const message = "Card is not valid"
                    const audience = {
                        deviceName: userItem.deviceName,
                        gateName: userItem.gateName,

                        key: 500,
                        message,
                    }

                    transaction.update(userRef.doc(userItem.key), {
                        audience: audience,
                    })

                    returnData = {
                        value: null,
                        code: 201,
                        message: message,
                    }

                    return returnData;
                }

                if (userData && userData.length > 0 && audienceData && audienceData.length > 0) {

                    const userItem = userData[0];
                    const audienceItem = audienceData[0];

                    const message = "Valid Audience"
                    const audience = {
                        checkIn_date: new Date(),
                        checkIn_date_key: toDateKey(new Date()),
                        deviceName: userItem.deviceName,
                        gateName: userItem.gateName,

                        key: audienceItem.key,
                        audienceKey: audienceItem.key,
                        full_name: audienceItem.full_name,
                        gender: audienceItem.gender,
                        message,
                    }

                    transaction.update(userRef.doc(userItem.key), {
                        audience: audience,
                    })

                    //CHECK IN

                    returnData = {
                        value: audience,
                        code: 200,
                        message: message,
                    }

                    return returnData;

                } else {

                    returnData = {
                        value: null,
                        code: 201,
                        message: "No data valid",
                    }
                    return returnData;
                }
            })
                .then(data => {

                    return res.status(200).send({ data: data.value, error: null, code: data.code, message: data.message, success: true });
                }).catch(error => {

                    return res.status(200).send({ data: null, error: error, code: 500, message: "Server no found", success: false })
                })

        } catch (error) {

            return res.status(200).send({ data: null, error: error, code: 500, message: "Server no found11", success: false })
        }
    });
});