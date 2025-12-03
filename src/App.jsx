"use client";

import { useState } from "react";

function DeleteNoteButton({ onButtonClick }) {
  return (
    <button className="delete_note" onClick={() => onButtonClick()}>
      Удалить заметку
    </button>
  );
}

function EditNoteButton({ onButtonClick }) {
  return (
    <button className="edit_note" onClick={() => onButtonClick()}>
      Редактировать заметку
    </button>
  );
}

function SaveNoteButton({ onButtonClick }) {
  return (
    <button className="save_note" onClick={() => onButtonClick()}>
      Сохранить изменения
    </button>
  );
}

function Note({ id, text, deleteNote, saveNote }) {
  const [checked, setChecked] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);
  return (
    <div>
      {isEditing ? (
        <>
          <input
            style={{ width: "300px" }}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <SaveNoteButton
            onButtonClick={() => {
              saveNote(editText);
              setIsEditing(false);
            }}
          />
        </>
      ) : (
        <>
          <input
            type="checkbox"
            value={checked}
            onClick={() => setChecked((x) => !x)}
          />
          <label style={{ textDecoration: checked ? "line-through" : "" }}>
            {text}
          </label>
          <EditNoteButton onButtonClick={() => setIsEditing(true)} />
          <DeleteNoteButton onButtonClick={deleteNote} />
        </>
      )}
    </div>
  );
}

function CreateNote({ onButtonClick }) {
  const [text, setText] = useState("");
  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "500px", height: "200px" }}
      />
      <button className="create_note" onClick={() => onButtonClick(text)}>
        Добавить заметку
      </button>
    </div>
  );
}

function List({ notes, deleteNoteButton, saveNoteButton }) {
  return (
    <div>
      {notes.map((note) => (
        <Note
          key={note.id}
          id={note.id}
          text={note.text}
          deleteNote={() => deleteNoteButton(note.id)}
          saveNote={(text) => saveNoteButton(note.id, text)}
        />
      ))}
    </div>
  );
}

export default function App() {
  let notesPrev = [];
  for (let id of Object.keys(localStorage).reverse()) {
    notesPrev.push({ id: Number(id), text: localStorage[id] });
  }
  const [notes, setNotes] = useState(notesPrev);

  function createNote(text) {
    let id = 0;
    if (notes.length != 0) {
      id = notes[notes.length - 1].id + 1;
    }
    setNotes([...notes, { id: id, text: text }]);
    localStorage[id] = text;
  }

  function deleteNote(id) {
    const new_notes = notes.filter((note) => note.id != id);
    setNotes(new_notes);
    localStorage.removeItem(id);
  }

  function saveNote(id, text) {
    const newNotes = notes.map((note) =>
      note.id == id ? { ...note, text: text } : note,
    );
    setNotes(newNotes);
    localStorage[id] = text;
  }

  return (
    <>
      <CreateNote onButtonClick={createNote} />
      <List
        notes={notes}
        deleteNoteButton={deleteNote}
        saveNoteButton={saveNote}
      />
    </>
  );
}
