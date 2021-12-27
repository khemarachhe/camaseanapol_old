import * as functions from 'firebase-functions';
import * as admin from "firebase-admin";
import { pushToObject, toDateKey } from './mapping.service';

const cors = require('cors')({ origin: true });
const corsHandler = cors;

admin.initializeApp({
    // ...functions.config().firebase,
    // credential: admin.credential.cert(serviceAccount),
});
const fdb = admin.firestore();
fdb.settings({ timestampsInSnapshots: true });

export const scanConnectCard = functions.https.onRequest(async (req, res) => {
    return corsHandler(req, res, () => {
        try {

            const scan_code = req.query.scan_code;
            const db = admin.firestore();
            let returnData = null;

            const userKey = "lq9tNpiqwXQqnGz29dN0ox5mGLt1"
            const userRef = db.collection("users").doc(userKey);
            const audiencesRef = db.collection("audiences")
            return admin.firestore().runTransaction(async transaction => {
                const userDoc = await transaction.get(userRef);
                const userData = pushToObject(userDoc)

                if (userData.nfc_profile && userData.nfc_profile.key) {
                    const audiencesDoc = await transaction.get(audiencesRef.doc(userData.nfc_profile.key));
                    const audiencesData = pushToObject(audiencesDoc)
                    if (audiencesData && !audiencesData.is_connected) {

                        const nfcProfile = {
                            ...userData.nfc_profile,
                            is_connected: true,
                        }

                        transaction.update(userRef, {
                            nfc_profile: nfcProfile,
                        })

                        transaction.update(audiencesRef.doc(userData.nfc_profile.key), {
                            is_connected: true,
                            nfc_card_no: scan_code,
                            connected_date: new Date(),
                            connected_date_key: toDateKey(new Date()),
                        })

                        returnData = {
                            value: userData.nfc_profile,
                            code: 200,
                            message: "Valid Audience",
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