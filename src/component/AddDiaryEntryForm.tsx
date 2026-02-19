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
					<input
						type='radio'
						name='great'
						onChange={() => setVisibility('great')}
					/>{' '}
					great
					<input
						type='radio'
						name='good'
						onChange={() => setVisibility('good')}
					/>{' '}
					good
					<input
						type='radio'
						name='ok'
						onChange={() => setVisibility('ok')}
					/>{' '}
					ok
					<input
						type='radio'
						name='poor'
						onChange={() => setVisibility('poor')}
					/>{' '}
					poor
				</p>
				<p>
					weather sunny
					<input
						type='radio'
						name='sunny'
						onChange={() => setWeather('sunny')}
					/>{' '}
					rainy
					<input
						type='radio'
						name='rainy'
						onChange={() => setWeather('rainy')}
					/>{' '}
					cloudy
					<input
						type='radio'
						name='cloudy'
						onChange={() => setWeather('cloudy')}
					/>{' '}
					stormy
					<input
						type='radio'
						name='stormy'
						onChange={() => setWeather('stormy')}
					/>{' '}
					windy
					<input
						type='radio'
						name='windy'
						onChange={() => setWeather('windy')}
					/>{' '}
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
