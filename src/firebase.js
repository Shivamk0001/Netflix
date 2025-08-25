
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore,collection,addDoc } from "firebase/firestore";





const firebaseConfig = {
  apiKey: "AIzaSyBAQ4YiPFGVUFDtvKJ2SaOivQMAJbA_G0s",
  authDomain: "netflix-90064.firebaseapp.com",
  projectId: "netflix-90064",
  storageBucket: "netflix-90064.firebasestorage.app",
  messagingSenderId: "50817828557",
  appId: "1:50817828557:web:280bcfd8c36707d02b4b84",
  measurementId: "G-915BZDG6J1"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try{
       const res =  await createUserWithEmailAndPassword(auth, email, password);
       const user = res.user;
       await addDoc(collection(db, "user"),{
        uid: user.uid,
        name,
        authProvider: "local",
        email,
       });
    }catch(err){
        console.log(err);
        alert(err.message);
    }
}

const login = async (email, password) => {
    try{
       await signInWithEmailAndPassword(auth, email, password);
    }catch(err){
        console.log(err);
        alert(err.message);
    }
}

const logout = () => {
    auth.signOut();
}

export { auth, db, signup, login, logout };