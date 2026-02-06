
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getFirestore, collection, addDoc, deleteDoc, updateDoc, onSnapshot, query, orderBy, doc } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAew_4cnVZuaS6mUIR1oJoerg5YZrnqOk8",
    authDomain: "eventwebsite-2b79a.firebaseapp.com",
    projectId: "eventwebsite-2b79a",
    storageBucket: "eventwebsite-2b79a.firebasestorage.app",
    messagingSenderId: "485808018949",
    appId: "1:485808018949:web:125ec55e7819b47efcee6c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);



window.addTodo = async () => {
    const inputValue = document.getElementById("inputValue").value;

    if (!inputValue) {
        alert("Please enter task");
        return;
    }


    await addDoc(collection(db, "todos"), {
        text: inputValue,
        createdAt: new Date()
    });

    document.getElementById("inputValue").value = "";
};


const todoList = document.getElementById("todoList");

const q = query(collection(db, "todos"), orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {
    todoList.innerHTML = "";

    if (snapshot.empty) {
        todoList.innerHTML = "<li>No Todos Found</li>";
        return;
    }

    snapshot.forEach((docItem) => {
        const li = document.createElement("li");
        li.classList.add("todo-item");

        const span = document.createElement("span");
        span.textContent = docItem.data().text;

        const actions = document.createElement("div");
        actions.classList.add("actions");

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✕";

        deleteBtn.onclick = async () => {
            await deleteDoc(doc(db, "todos", docItem.id));
        };

        editBtn.onclick = async () => {
            const updated = prompt("Update Todo", docItem.data().text);
            if (updated) {
                await updateDoc(doc(db, "todos", docItem.id), {
                    text: updated
                });
            }
        };

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        todoList.appendChild(li);
    });
});