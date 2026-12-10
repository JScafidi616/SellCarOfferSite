import { useState } from 'react';

export default function CopyPhoneButton() {
	const [copied, setCopied] = useState<boolean>(false);
	const phoneNumber: string = '+50683583707';

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(phoneNumber);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error('Failed to copy: ', err);
		}
	};

	return (
		<button
			className='btn outline'
			onClick={handleCopy}
			style={{ width: '100%', marginTop: '0.5rem' }}
		>
			{copied ? '✅ ¡Copiado!' : '📋 Copiar Tel. 8358-3707'}
		</button>
	);
}
