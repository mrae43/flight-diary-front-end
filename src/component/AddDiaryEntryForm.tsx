import React, { useState } from 'react';
import type { Visibility, Weather } from '../types/diary';
import diaryService from '../services/diaryService';

interface AddDiaryEntryFormProps {
	onAddSuccess: () => void;
}

const AddDiaryEntryForm = ({ onAddSuccess }: AddDiaryEntryFormProps) => {
	const [date, setDate] = useState('');
	const [weather, setWeather] = useState<Weather>('sunny');
	const [visibility, setVisibility] = useState<Visibility>('great');
	const [comment, setComment] = useState('');
	const [errorMessage, setErrorMessage] = useState('');
	const handleSubmit = async (event: React.SubmitEvent) => {
		event.preventDefault();
		const newEntry = {
			date,
			weather,
			visibility,
			comment,
		};
		try {
			await diaryService.addNewDiary(newEntry);
			onAddSuccess();
			console.log({ date, weather, visibility, comment });
			setDate('');
			setComment('');
		} catch (error: unknown) {
			if (error instanceof Error) {
				setErrorMessage('Error: ' + error.message);
			} else {
				setErrorMessage('Something went wrong.');
			}
		}
	};
	return (
		<div>
			<h3>Add new Entry</h3>
			{errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
			<form onSubmit={handleSubmit}>
				<p>
					date{' '}
					<input
						type='date'
						value={date}
						onChange={(e) => setDate(e.target.value)}
					/>
				</p>
				<p>
					visibility{' '}
					<select
						value={visibility}
						onChange={(e) => setVisibility(e.target.value as Visibility)}>
						<option value='great'>great</option>
						<option value='good'>good</option>
						<option value='ok'>ok</option>
						<option value='poor'>poor</option>
					</select>
				</p>
				<p>
					weather{' '}
					<select
						value={weather}
						onChange={(e) => setWeather(e.target.value as Weather)}>
						<option value='sunny'>sunny</option>
						<option value='rainy'>rainy</option>
						<option value='cloudy'>cloudy</option>
						<option value='stormy'>stormy</option>
					</select>
				</p>
				<p>
					comment{' '}
					<input value={comment} onChange={(e) => setComment(e.target.value)} />
				</p>
				<button type='submit'>add</button>
			</form>
		</div>
	);
};

export default AddDiaryEntryForm;
