import AddDiaryEntryForm from './component/AddDiaryEntryForm';
import DiaryEntryList from './component/DiaryEntryList';

const App = () => {
	const diaryEntries = [
		{
			id: 1,
			date: '2017-01-01',
			weather: 'rainy',
			visibility: 'poor',
			comment: "Pretty scary flight, I'm glad I'm alive",
		},
		{
			id: 2,
			date: '2017-04-01',
			weather: 'sunny',
			visibility: 'good',
			comment: "Everything went better than expected, I'm learning much",
		},
	] as const;
	return (
		<>
			<AddDiaryEntryForm />
			<DiaryEntryList entries={diaryEntries} />
		</>
	);
};

export default App;
