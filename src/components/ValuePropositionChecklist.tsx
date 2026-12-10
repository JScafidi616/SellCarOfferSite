import React, { useState, useMemo } from 'react';

export interface BargainCardItem {
	id: string;
	icon: string;
	title: string;
	desc: string;
	checked: boolean;
}

interface ValuePropositionChecklistProps {
	items?: BargainCardItem[];
	onSelectionChange?: (selectedIds: string[], totalCount: number) => void;
}

const DEFAULT_BARGAIN_ITEMS: BargainCardItem[] = [
	{
		id: 'marchamo-2027',
		icon: '📄',
		title: 'Marchamo 2027 al Día',
		desc: 'Derecho de circulación cubierto para rodar tranquilo.',
		checked: true,
	},
	{
		id: 'traspaso-incluido',
		icon: '✍️',
		title: 'Traspaso Incluido',
		desc: 'Incluido en el precio acordado, sin costos ocultos.',
		checked: true,
	},
	{
		id: 'motor-1400',
		icon: '⚙️',
		title: 'Motor 1.400 cc Manual',
		desc: 'Económico en combustible y muy ágil en ciudad o ruta.',
		checked: true,
	},
	{
		id: 'ac-frio',
		icon: '❄️',
		title: 'Aire Acondicionado',
		desc: 'Enfriando bien para el día a día y viajes largos.',
		checked: true,
	},
	{
		id: 'trato-directo',
		icon: '🤝',
		title: 'Trato Directo',
		desc: 'Atención rápida sin intermediarios ni comisiones.',
		checked: true,
	},
];

export default function ValuePropositionChecklist({
	items = DEFAULT_BARGAIN_ITEMS,
	onSelectionChange,
}: ValuePropositionChecklistProps) {
	const [cards, setCards] = useState<BargainCardItem[]>(items);

	const includedCount = useMemo(
		() => cards.filter((item) => item.checked).length,
		[cards],
	);

	const toggleCard = (id: string) => {
		setCards((prev) => {
			const next = prev.map((item) =>
				item.id === id ? { ...item, checked: !item.checked } : item,
			);
			const selectedIds = next
				.filter((item) => item.checked)
				.map((item) => item.id);
			onSelectionChange?.(selectedIds, next.length);
			return next;
		});
	};

	return (
		<div className='space-y-5'>
			{/* Header + Verified Score Counter */}
			<div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4'>
				<div>
					<span className='inline-flex items-center rounded-full border border-[#ffb74d]/30 bg-[#ffb74d]/10 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-[#ffb74d]'>
						Valor Real Comprobado
					</span>
					<h2
						id='bargain-section-heading'
						className='font-display mt-2 text-3xl sm:text-4xl tracking-wide text-white'
					>
						¿POR QUÉ ₡3.600.000 ES UNA VERDADERA GANGA?
					</h2>
					<p className='mt-1 text-xs sm:text-sm text-[#9e9ea8]'>
						Marcá cada beneficio incluido para comprobar todo lo que ya viene
						resuelto y sin gastos sorpresa.
					</p>
				</div>

				<div className='shrink-0 rounded-2xl border border-white/15 bg-[#0a0a0c] px-4 py-2.5 text-right'>
					<p className='font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#ffb74d]'>
						Puntos Verificados
					</p>
					<p
						aria-live='polite'
						className='font-mono-tech text-xl font-black text-white'
					>
						{includedCount} / {cards.length} Incluidos
					</p>
				</div>
			</div>

			{/* 5-Column Checklist Grid */}
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3'>
				{cards.map((item) => (
					<button
						key={item.id}
						type='button'
						aria-pressed={item.checked}
						onClick={() => toggleCard(item.id)}
						className={`text-left rounded-2xl p-3.5 border transition cursor-pointer flex flex-col justify-between gap-2.5 ${
							item.checked
								? 'bg-[#00e676]/12 border-[#00e676]/45 shadow-lg shadow-[#00e676]/10'
								: 'bg-[#0a0a0c]/80 border-white/10 opacity-70 hover:opacity-100 hover:border-white/25'
						}`}
					>
						<div className='flex items-center justify-between gap-2'>
							<span className='text-xl' aria-hidden='true'>
								{item.icon}
							</span>
							<span
								className={`font-mono-tech px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
									item.checked
										? 'bg-[#00e676] text-[#0a0a0c]'
										: 'bg-[#1a1a20] text-[#9e9ea8] border border-white/10'
								}`}
							>
								{item.checked ? '✓ Incluido' : 'Verificar'}
							</span>
						</div>

						<div>
							<h3 className='text-sm font-extrabold text-white'>
								{item.title}
							</h3>
							<p className='text-[11px] text-[#9e9ea8] mt-1 leading-snug'>
								{item.desc}
							</p>
						</div>
					</button>
				))}
			</div>
		</div>
	);
}
