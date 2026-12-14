const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();
const ADMIN_UID = "MkIzT7zARwZ4cPpFLsU56rF725s1";

exports.createMember = onCall(async (request) => {
  if (!request.auth || request.auth.uid !== ADMIN_UID) {
    throw new HttpsError("permission-denied", "Admin kawai zai iya kirkirar memba.");
  }
  const { name, email, password, totalAmount } = request.data || {};
  if (typeof name !== "string" || !name.trim() ||
      typeof email !== "string" || !email.includes("@") ||
      typeof password !== "string" || password.length < 8 ||
      !Number.isFinite(Number(totalAmount)) || Number(totalAmount) <= 0) {
    throw new HttpsError("invalid-argument", "Duba suna, email, password (a kalla haruffa 8), da jimillar kudi.");
  }

  let user;
  try {
    user = await getAuth().createUser({
      email: email.trim().toLowerCase(),
      password,
      displayName: name.trim()
    });
    await db.doc(`members/${user.uid}`).set({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      totalAmount: Number(totalAmount),
      createdAt: FieldValue.serverTimestamp(),
      createdBy: ADMIN_UID
    });
    return { uid: user.uid, message: "An kirkiri memba." };
  } catch (err) {
    if (user) await getAuth().deleteUser(user.uid).catch(() => {});
    if (err instanceof HttpsError) throw err;
    throw new HttpsError("already-exists", err.message || "Ba a iya kirkirar memba ba.");
  }
});
