import React, { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

export default function App() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [department, setDepartment] = useState("");
  const [events, setEvents] = useState([]);

  // 🔹 Authentication
  const signUp = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
      setMsg("Signed up ✅");
    } catch (e) {
      setMsg(e.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      setMsg("Logged in ✅");
    } catch (e) {
      setMsg(e.message);
    }
  };

  // 🔹 Firestore CRUD
  const addEvent = async () => {
    if (!name || !college || !department) {
      alert("Please fill all fields");
      return;
    }

    try {
      // path: student -> student -> data
      const dataRef = collection(db, "student", "student", "data");
      await addDoc(dataRef, {
        name,
        college,
        department,
      });

      setName("");
      setCollege("");
      setDepartment("");
      loadEvents();
    } catch (e) {
      console.error("Error adding document:", e);
      setMsg(e.message);
    }
  };

  const loadEvents = async () => {
    try {
      const dataRef = collection(db, "student", "student", "data");
      const snapshot = await getDocs(dataRef);
      setEvents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    } catch (e) {
      console.error("Error loading documents:", e);
      setMsg(e.message);
    }
  };

  const deleteEvent = async (id) => {
    try {
      const docRef = doc(db, "student", "student", "data", id);
      await deleteDoc(docRef);
      loadEvents();
    } catch (e) {
      console.error("Error deleting document:", e);
      setMsg(e.message);
    }
  };

  const updateEvent = async (id) => {
    const newName = prompt("Enter new name:");
    const newCollege = prompt("Enter new college:");
    const newDept = prompt("Enter new department:");
    if (!newName || !newCollege || !newDept) return;

    try {
      const docRef = doc(db, "student", "student", "data", id);
      await updateDoc(docRef, {
        name: newName,
        college: newCollege,
        department: newDept,
      });
      loadEvents();
    } catch (e) {
      console.error("Error updating document:", e);
      setMsg(e.message);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>Student Management</h2>

      <h3>Authentication</h3>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
        value={pass}
      />
      <br />
      <button onClick={signUp}>Sign Up</button>{" "}
      <button onClick={login}>Login</button>
      <p>{msg}</p>

      <hr />

      <h3>Student Data</h3>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="College"
        value={college}
        onChange={(e) => setCollege(e.target.value)}
      />
      <input
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />
      <button onClick={addEvent}>Add Student</button>

      <ul>
        {events.map((e) => (
          <li key={e.id}>
            {e.name} | {e.college} | {e.department}{" "}
            <button onClick={() => updateEvent(e.id)}>Edit</button>{" "}
            <button onClick={() => deleteEvent(e.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
