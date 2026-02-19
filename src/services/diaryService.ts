import axios from 'axios';

import { ApiBaseUrl } from '../constant';
import type { DiaryEntry, DiaryEntryForms } from '../types/diary';

const getAll = async () => {
	const { data } = await axios.get<DiaryEntry[]>(`${ApiBaseUrl}/api/diaries`);

	return data;
};

const addNewDiary = async (object: DiaryEntryForms) => {
	const { data } = await axios.post<DiaryEntry>(
		`${ApiBaseUrl}/api/diaries`,
		object,
	);

	return data;
};

export default {
	getAll,
	addNewDiary,
};
