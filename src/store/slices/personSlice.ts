import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Person {
  id: string;
  prefix: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  nationality: string;
  citizenId: string;
  gender: string;
  phone: string;
  passportNo: string;
  expectedSalary: string;
}

export interface PersonFormState {
  editingId: string | null;
  prefix: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  nationality: string;
  citizenId: string;
  gender: string;
  phone: string;
  passportNo: string;
  expectedSalary: string;
}

interface PersonState {
  persons: Person[];
  form: PersonFormState;
  selectedIds: string[];
}

const STORAGE_KEY = 'persons';

function loadFromStorage(): Person[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Person[]) : [];
  } catch {
    return [];
  }
}

function saveToStorage(persons: Person[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persons));
}

const emptyForm: PersonFormState = {
  editingId: null,
  prefix: '',
  firstName: '',
  lastName: '',
  birthDate: '',
  nationality: '',
  citizenId: '',
  gender: '',
  phone: '',
  passportNo: '',
  expectedSalary: '',
};

const initialState: PersonState = {
  persons: [],
  form: emptyForm,
  selectedIds: [],
};

const personSlice = createSlice({
  name: 'person',
  initialState,
  reducers: {
    loadPersons(state) {
      state.persons = loadFromStorage();
    },
    setFormField(
      state,
      action: PayloadAction<{ field: keyof PersonFormState; value: string }>
    ) {
      const { field, value } = action.payload;
      (state.form as Record<string, string | null>)[field] = value;
    },
    resetForm(state) {
      state.form = emptyForm;
    },
    setEditPerson(state, action: PayloadAction<Person>) {
      const p = action.payload;
      state.form = {
        editingId: p.id,
        prefix: p.prefix,
        firstName: p.firstName,
        lastName: p.lastName,
        birthDate: p.birthDate,
        nationality: p.nationality,
        citizenId: p.citizenId,
        gender: p.gender,
        phone: p.phone,
        passportNo: p.passportNo,
        expectedSalary: p.expectedSalary,
      };
    },
    savePerson(state) {
      const { editingId, ...fields } = state.form;
      if (editingId) {
        const idx = state.persons.findIndex((p) => p.id === editingId);
        if (idx !== -1) {
          state.persons[idx] = { id: editingId, ...fields };
        }
      } else {
        const newPerson: Person = {
          id: Math.random().toString(36).slice(2),
          ...fields,
        };
        state.persons.push(newPerson);
      }
      saveToStorage(state.persons);
      state.form = emptyForm;
    },
    deletePerson(state, action: PayloadAction<string>) {
      state.persons = state.persons.filter((p) => p.id !== action.payload);
      state.selectedIds = state.selectedIds.filter((id) => id !== action.payload);
      saveToStorage(state.persons);
    },
    deleteSelected(state) {
      state.persons = state.persons.filter(
        (p) => !state.selectedIds.includes(p.id)
      );
      state.selectedIds = [];
      saveToStorage(state.persons);
    },
    setSelectedIds(state, action: PayloadAction<string[]>) {
      state.selectedIds = action.payload;
    },
    savePersonData(state, action: PayloadAction<Omit<Person, 'id'>>) {
      if (state.form.editingId) {
        const idx = state.persons.findIndex((p) => p.id === state.form.editingId);
        if (idx !== -1) {
          state.persons[idx] = { id: state.form.editingId, ...action.payload };
        }
      } else {
        state.persons.push({
          id: Math.random().toString(36).slice(2),
          ...action.payload,
        });
      }
      saveToStorage(state.persons);
      state.form = emptyForm;
    },
  },
});

export const {
  loadPersons,
  setFormField,
  resetForm,
  setEditPerson,
  savePerson,
  savePersonData,
  deletePerson,
  deleteSelected,
  setSelectedIds,
} = personSlice.actions;

export default personSlice.reducer;
