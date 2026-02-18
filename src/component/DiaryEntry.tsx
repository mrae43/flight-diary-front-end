import type { DiaryEntry } from '../types/diary';

interface Props {
	entry: DiaryEntry;
}

const DiaryEntryComponent = ({ entry }: Props) => {
	return (
		<div>
			<h5>{entry.date}</h5>
			<p>visibility: {entry.visibility}</p>
			<p>weather: {entry.weather}</p>
			{entry.comment && <p>comment: {entry.comment}</p>}
		</div>
	);
};

export default DiaryEntryComponent;
