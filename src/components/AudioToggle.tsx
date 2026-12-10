import { useState, useRef } from 'react';

export default function AudioToggle() {
	const [isPlaying, setIsPlaying] = useState<boolean>(false);
	const audioRef = useRef<HTMLAudioElement | null>(null);

	const toggleAudio = () => {
		if (!audioRef.current) return;
		if (isPlaying) {
			audioRef.current.pause();
		} else {
			audioRef.current
				.play()
				.catch((e) => console.error('Audio play failed:', e));
		}
		setIsPlaying(!isPlaying);
	};

	return (
		<>
			{/* Add your audio file to the public/ folder */}
			<audio ref={audioRef} src='/background-music.mp3' loop />
			<button
				className='btn outline'
				onClick={toggleAudio}
				aria-pressed={isPlaying}
				style={{
					position: 'fixed',
					top: '1rem',
					right: '1rem',
					zIndex: 100,
					boxShadow: 'var(--shadow)',
				}}
			>
				{isPlaying ? '🎵 Música: ON' : '🔇 Activar Sonido'}
			</button>
		</>
	);
}
