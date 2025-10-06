import React, { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";

export default function App() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const [eventName, setEventName] = useState("");
  const [events, setEvents] = useState([]);

  const signUp = async () => {
    try { await createUserWithEmailAndPassword(auth,email,pass); setMsg("Signed up ✅"); }
    catch(e){ setMsg(e.message); }
  }

  const login = async () => {
    try { await signInWithEmailAndPassword(auth,email,pass); setMsg("Logged in ✅"); }
    catch(e){ setMsg(e.message); }
  }

  const addEvent = async () => {
    if(eventName==="") return;
    await addDoc(collection(db,"events"), {name:eventName});
    setEventName("");
    loadEvents();
  }

  const loadEvents = async () => {
    const snapshot = await getDocs(collection(db,"events"));
    setEvents(snapshot.docs.map(doc=>({id:doc.id, ...doc.data()})));
  }

  const deleteEvent = async (id) => {
    await deleteDoc(doc(db,"events",id));
    loadEvents();
  }

  const updateEvent = async (id) => {
    const newName = prompt("Enter new event name:");
    if(!newName) return;
    await updateDoc(doc(db,"events",id), {name:newName});
    loadEvents();
  }

  useEffect(()=>{ loadEvents(); },[]);

  return (
    <div style={{padding:20,fontFamily:"sans-serif"}}>
      <h2>Event Manager</h2>
      <h3>Authentication</h3>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/><br/>
      <input type="password" placeholder="Password" onChange={e=>setPass(e.target.value)}/><br/>
      <button onClick={signUp}>Sign Up</button>{' '}
      <button onClick={login}>Login</button>
      <p>{msg}</p>
      <hr/>

      <h3>Events</h3>
      <input placeholder="Event name" value={eventName} onChange={e=>setEventName(e.target.value)}/>
      <button onClick={addEvent}>Add Event</button>

      <ul>
        {events.map(e=>(
          <li key={e.id}>
            {e.name} {' '}
            <button onClick={()=>updateEvent(e.id)}>Edit</button>{' '}
            <button onClick={()=>deleteEvent(e.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
