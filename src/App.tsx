import { useCallback, useEffect, useState } from 'react';
import AddDiaryEntryForm from './component/AddDiaryEntryForm';
import DiaryEntryList from './component/DiaryEntryList';
import diaryService from './services/diaryService';
import type { DiaryEntry } from './types/diary';

const App = () => {
	const [diaries, setDiaries] = useState<DiaryEntry[]>([]);

	const fetchDiaries = useCallback(async () => {
		const diaries = await diaryService.getAll();
		setDiaries(diaries);
	}, []);

	useEffect(() => {
		void (async () => {
			await fetchDiaries();
		})();
	}, [fetchDiaries]);

	return (
		<>
			<AddDiaryEntryForm onAddSuccess={fetchDiaries} />
			<DiaryEntryList entries={diaries} />
		</>
	);
};

export default App;
