import { useState } from 'react';

export default function InteractiveControls() {
	const [engineOn, setEngineOn] = useState<boolean>(false);
	const [locked, setLocked] = useState<boolean>(true);
	const [acOn, setAcOn] = useState<boolean>(false);

	return (
		<div
			className='card'
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
				gap: '1rem',
				textAlign: 'center',
			}}
		>
			<button
				className='btn outline'
				onClick={() => setEngineOn(!engineOn)}
				aria-pressed={engineOn}
			>
				{engineOn ? '🔊 Motor ON' : '🔑 Encender Motor'}
			</button>
			<button
				className='btn outline'
				onClick={() => setLocked(!locked)}
				aria-pressed={locked}
			>
				{locked ? '🔒 Cerrado' : '🔓 Cierre Central'}
			</button>
			<button
				className='btn outline'
				onClick={() => setAcOn(!acOn)}
				aria-pressed={acOn}
			>
				{acOn ? '❄️ A/C 100%' : '❄️ Probar A/C'}
			</button>
		</div>
	);
}
