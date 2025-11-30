
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword,EmailAuthProvider,getAuth,
    signInWithEmailAndPassword,signOut
} from 'firebase/auth';

import { addDoc , collection, getFirestore } from "firebase/firestore";



    

const firebaseConfig = {
  apiKey: "AIzaSyB8PwZE0JIRu7MSY6dREo1hjrY2XuuDQPA",
  authDomain: "login-7f7fc.firebaseapp.com",
  projectId: "login-7f7fc",
  storageBucket: "login-7f7fc.firebasestorage.app",
  messagingSenderId: "990961059430",
  appId: "1:990961059430:web:f77b73c97771399b07cfa7"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name,Email,password)=>{

    try{

         const res = await createUserWithEmailAndPassword(auth,Email,password);
         const user = res.user;
         await addDoc(collection(db,"user"),{
            uid: user.uid,
            name,
            EmailAuthProvider:"local",
            Email,
         })

    } catch(error){
      
        console.log(error);
        alert(error);
    }
}

const login = async(Email,password)=>{
    try{

      await signInWithEmailAndPassword(auth,Email,password)

    }catch(error){
       console.log(error);
       alert(error)

    }

}

const logout = ()=>{
    signOut(auth);

}
export {auth,db,login,signup,logout};