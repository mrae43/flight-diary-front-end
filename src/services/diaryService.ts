import axios from 'axios';

import { ApiBaseUrl } from '../constant';
import type { DiaryEntry } from '../types/diary';

const getAll = async () => {
	const { data } = await axios.get<DiaryEntry[]>(`${ApiBaseUrl}/api/diaries`);

	return data;
};

export default {
	getAll,
};
