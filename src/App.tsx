import { useEffect, useState } from 'react';
import AddDiaryEntryForm from './component/AddDiaryEntryForm';
import DiaryEntryList from './component/DiaryEntryList';
import diaryService from './services/diaryService';
import type { DiaryEntry } from './types/diary';

const App = () => {
	const [diaries, setDiaries] = useState<DiaryEntry[]>([]);

	useEffect(() => {
		const fetchDiaryList = async () => {
			const diaries = await diaryService.getAll();
			setDiaries(diaries);
		};

		void fetchDiaryList();
	}, []);
	return (
		<>
			<AddDiaryEntryForm />
			<DiaryEntryList entries={diaries} />
		</>
	);
};

export default App;
