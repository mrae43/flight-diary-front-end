import DiaryEntryComponent from './DiaryEntry';
import type { DiaryEntry as DiaryEntryType } from '../types/diary';

interface DiaryEntryProps {
	entries: readonly DiaryEntryType[];
}

const DiaryEntryList = ({ entries }: DiaryEntryProps) => {
	return (
		<div>
			<h3>Diary Entries</h3>
			{entries.map((entry) => (
				<>
					<DiaryEntryComponent key={entry.id} entry={entry} />
				</>
			))}
		</div>
	);
};

export default DiaryEntryList;
