import { getDB, insert, saveDB } from "./db.js"


//getAllNotes, findNotes, removeNote, removeAllNotes
export const newNote = async (data, tags) => {
    const note = {
        id: Date.now(),
        tag: tags,
        content: data
    };
   await insert(note);
   return note;
}

export const getAllNotes = async () => {
    const dbData = await getDB();
    return dbData.notes;
}

export const findNotes = async (filter) => {
    const dbData = await getDB();
    const matchedNotes = dbData.notes.filter(x => x.content.toLowerCase().includes(filter.toLowerCase()));
    return matchedNotes;
}

export const removeNote = async (id) => {
    const dbData = await getDB();
    const match = dbData.notes.find(x => x.id == id)

    if(match){
        const restNotes = dbData.notes.filter(x => x.id != id);
        saveDB({notes : restNotes});
    }
    return match ? match : 'No notes to delete'
}

export const removeAllNotes = async () => {
    saveDB({notes : []});
}