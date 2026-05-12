import React, { useState } from 'react';

const FLOOR_PLANS = {
  1: { // Ельцин Центр — open space с панорамными окнами
    name: 'Ельцин Центр', width: 560, height: 360,
    rooms: [
      { x: 10, y: 10, w: 540, h: 340, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
    ],
    meetingRooms: [
      { id: 'MR1', x: 400, y: 20, w: 140, h: 100, label: 'Переговорная A', capacity: 8 },
    ],
    desks: [
      { id:'1A', x:40, y:40, tag:'окно' },{ id:'1B', x:100, y:40, tag:'окно' },{ id:'1C', x:160, y:40, tag:'окно' },{ id:'1D', x:220, y:40, tag:'окно' },
      { id:'2A', x:40, y:120 },{ id:'2B', x:100, y:120 },{ id:'2C', x:160, y:120 },{ id:'2D', x:220, y:120 },
      { id:'3A', x:40, y:200 },{ id:'3B', x:100, y:200 },{ id:'3C', x:160, y:200 },{ id:'3D', x:220, y:200 },
      { id:'4A', x:40, y:270, tag:'окно' },{ id:'4B', x:100, y:270, tag:'окно' },{ id:'4C', x:160, y:270, tag:'окно' },{ id:'4D', x:220, y:270, tag:'окно' },
    ],
    features: [
      { x: 420, y: 180, w: 110, h: 60, label: 'Кухня ☕', fill: '#fef3c7' },
      { x: 420, y: 260, w: 110, h: 60, label: 'Лаунж 🛋️', fill: '#ede9fe' },
    ],
    windows: [
      { x1: 15, y1: 10, x2: 350, y2: 10, side: 'top' },
      { x1: 15, y1: 350, x2: 350, y2: 350, side: 'bottom' },
    ],
    doors: [{ x: 540, y: 155, side: 'right' }],
  },
  2: { // ВЫСОЦКИЙ
    name: 'ВЫСОЦКИЙ', width: 560, height: 360,
    rooms: [
      { x: 10, y: 10, w: 540, h: 340, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
      { x: 20, y: 20, w: 150, h: 130, label: 'Офис A', fill: '#e6f2f0', stroke: '#004d43' },
      { x: 20, y: 170, w: 150, h: 150, label: 'Офис B', fill: '#e6f2f0', stroke: '#004d43' },
    ],
    meetingRooms: [
      { id: 'MR1', x: 420, y: 120, w: 120, h: 80, label: 'Переговорная', capacity: 6 },
    ],
    desks: [
      { id:'1A', x:210, y:40 },{ id:'1B', x:270, y:40 },{ id:'1C', x:330, y:40 },
      { id:'2A', x:210, y:120 },{ id:'2B', x:270, y:120 },{ id:'2C', x:330, y:120 },
      { id:'3A', x:210, y:200 },{ id:'3B', x:270, y:200 },{ id:'3C', x:330, y:200 },
      { id:'4A', x:210, y:270, tag:'окно' },{ id:'4B', x:270, y:270, tag:'окно' },{ id:'4C', x:330, y:270, tag:'окно' },
    ],
    features: [
      { x: 420, y: 20, w: 120, h: 80, label: 'Панорама 🏙️', fill: '#dbeafe' },
      { x: 420, y: 220, w: 120, h: 100, label: 'Кухня ☕', fill: '#fef3c7' },
    ],
    windows: [{ x1: 200, y1: 350, x2: 540, y2: 350, side: 'bottom' }],
    doors: [{ x: 10, y: 155, side: 'left' }],
  },
  3: { // Names — L-образный
    name: 'Names', width: 560, height: 360,
    rooms: [
      { x: 10, y: 10, w: 540, h: 210, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
      { x: 10, y: 220, w: 300, h: 130, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
    ],
    meetingRooms: [
      { id: 'MR1', x: 380, y: 30, w: 150, h: 80, label: 'Переговорная 🗣️', capacity: 10 },
    ],
    desks: [
      { id:'1A', x:30, y:35, tag:'окно' },{ id:'1B', x:90, y:35, tag:'окно' },{ id:'1C', x:150, y:35, tag:'окно' },{ id:'1D', x:210, y:35, tag:'окно' },{ id:'1E', x:270, y:35, tag:'окно' },
      { id:'2A', x:30, y:115 },{ id:'2B', x:90, y:115 },{ id:'2C', x:150, y:115 },{ id:'2D', x:210, y:115 },{ id:'2E', x:270, y:115 },
      { id:'3A', x:30, y:245 },{ id:'3B', x:90, y:245 },{ id:'3C', x:150, y:245 },{ id:'3D', x:210, y:245 },
    ],
    features: [
      { x: 380, y: 130, w: 150, h: 70, label: 'Ивенты 🎤', fill: '#ede9fe' },
      { x: 330, y: 240, w: 200, h: 90, label: 'Нетворкинг 🤝', fill: '#fef3c7' },
    ],
    windows: [{ x1: 15, y1: 10, x2: 350, y2: 10, side: 'top' }],
    doors: [{ x: 540, y: 100, side: 'right' }],
  },
  4: { // SmartSpace — тихий коворкинг
    name: 'SmartSpace', width: 560, height: 360,
    rooms: [
      { x: 10, y: 10, w: 540, h: 340, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
    ],
    meetingRooms: [
      { id: 'MR1', x: 370, y: 30, w: 160, h: 70, label: 'Зум-кабина 🎧', capacity: 2 },
    ],
    desks: [
      { id:'A1', x:30, y:40, tag:'окно' },{ id:'A2', x:30, y:120 },{ id:'A3', x:30, y:200 },{ id:'A4', x:30, y:275 },
      { id:'B1', x:130, y:40, tag:'окно' },{ id:'B2', x:130, y:120 },{ id:'B3', x:130, y:200 },{ id:'B4', x:130, y:275 },
      { id:'C1', x:230, y:40, tag:'окно' },{ id:'C2', x:230, y:120 },{ id:'C3', x:230, y:200 },{ id:'C4', x:230, y:275 },
    ],
    features: [
      { x: 370, y: 120, w: 160, h: 70, label: 'Тихая зона 🤫', fill: '#dbeafe' },
      { x: 370, y: 210, w: 160, h: 110, label: 'Кухня & кофе ☕', fill: '#fef3c7' },
    ],
    windows: [{ x1: 15, y1: 10, x2: 310, y2: 10, side: 'top' }],
    doors: [{ x: 540, y: 170, side: 'right' }],
  },
  5: { // Free People — коммьюнити
    name: 'Free People', width: 560, height: 360,
    rooms: [
      { x: 10, y: 10, w: 540, h: 340, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
    ],
    meetingRooms: [
      { id: 'MR1', x: 350, y: 140, w: 180, h: 70, label: 'Переговорная', capacity: 6 },
    ],
    desks: [
      { id:'T1', x:60, y:50, tag:'окно' },{ id:'T2', x:140, y:50, tag:'окно' },{ id:'T3', x:220, y:50, tag:'окно' },
      { id:'T4', x:60, y:130 },{ id:'T5', x:140, y:130 },{ id:'T6', x:220, y:130 },
      { id:'S1', x:60, y:240 },{ id:'S2', x:140, y:240 },{ id:'S3', x:220, y:240 },{ id:'S4', x:300, y:240 },
    ],
    features: [
      { x: 350, y: 30, w: 180, h: 90, label: 'Коммьюнити 🤝', fill: '#ede9fe' },
      { x: 350, y: 240, w: 180, h: 80, label: 'Бар & кухня 🍕', fill: '#fef3c7' },
    ],
    windows: [{ x1: 15, y1: 10, x2: 310, y2: 10, side: 'top' }],
    doors: [{ x: 10, y: 170, side: 'left' }],
  },
  6: { // Рубин — лофт
    name: 'Рубин', width: 560, height: 360,
    rooms: [
      { x: 10, y: 10, w: 540, h: 340, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
    ],
    meetingRooms: [
      { id: 'MR1', x: 410, y: 30, w: 120, h: 100, label: 'Лофт-зал 🏭', capacity: 12 },
    ],
    desks: [
      { id:'R1-1', x:30, y:40, tag:'окно' },{ id:'R1-2', x:100, y:40, tag:'окно' },{ id:'R1-3', x:170, y:40, tag:'окно' },{ id:'R1-4', x:240, y:40, tag:'окно' },{ id:'R1-5', x:310, y:40, tag:'окно' },
      { id:'R2-1', x:30, y:130 },{ id:'R2-2', x:100, y:130 },{ id:'R2-3', x:170, y:130 },{ id:'R2-4', x:240, y:130 },{ id:'R2-5', x:310, y:130 },
      { id:'R3-1', x:30, y:220 },{ id:'R3-2', x:100, y:220 },{ id:'R3-3', x:170, y:220 },{ id:'R3-4', x:240, y:220 },{ id:'R3-5', x:310, y:220 },
    ],
    features: [
      { x: 410, y: 150, w: 120, h: 50, label: 'Кухня ☕', fill: '#fef3c7' },
      { x: 410, y: 220, w: 120, h: 100, label: 'Лаунж 🛋️', fill: '#ede9fe' },
    ],
    windows: [
      { x1: 15, y1: 10, x2: 380, y2: 10, side: 'top' },
      { x1: 15, y1: 350, x2: 380, y2: 350, side: 'bottom' },
    ],
    doors: [{ x: 540, y: 155, side: 'right' }],
  },
  7: { // Домна — креативный кластер
    name: 'Домна', width: 560, height: 360,
    rooms: [
      { x: 10, y: 10, w: 350, h: 340, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
      { x: 370, y: 10, w: 180, h: 340, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
    ],
    meetingRooms: [
      { id: 'MR1', x: 390, y: 30, w: 140, h: 120, label: 'Зал событий 🎤', capacity: 20 },
    ],
    desks: [
      { id:'D1', x:30, y:35, tag:'окно' },{ id:'D2', x:100, y:35, tag:'окно' },{ id:'D3', x:170, y:35, tag:'окно' },{ id:'D4', x:240, y:35, tag:'окно' },
      { id:'D5', x:30, y:120 },{ id:'D6', x:100, y:120 },{ id:'D7', x:170, y:120 },{ id:'D8', x:240, y:120 },
      { id:'D9', x:30, y:200 },{ id:'D10', x:100, y:200 },
    ],
    features: [
      { x: 170, y: 190, w: 170, h: 60, label: 'Тестовая зона 🧪', fill: '#fce7f3' },
      { x: 30, y: 270, w: 310, h: 55, label: 'Лекторий 🎓', fill: '#ede9fe' },
      { x: 390, y: 170, w: 140, h: 150, label: 'Шоурум 🎨', fill: '#fef3c7' },
    ],
    windows: [{ x1: 15, y1: 10, x2: 350, y2: 10, side: 'top' }],
    doors: [{ x: 360, y: 175, side: 'inner' }, { x: 10, y: 155, side: 'left' }],
  },
  8: { // Clever Park — бизнес-класс
    name: 'Clever Park', width: 560, height: 360,
    rooms: [
      { x: 10, y: 10, w: 540, h: 340, label: '', fill: '#f8faf9', stroke: '#d1d5db' },
      { x: 20, y: 20, w: 200, h: 100, label: 'Офис Premium', fill: '#e6f2f0', stroke: '#004d43' },
      { x: 20, y: 140, w: 200, h: 100, label: 'Офис Standard', fill: '#e6f2f0', stroke: '#004d43' },
    ],
    meetingRooms: [
      { id: 'MR1', x: 20, y: 260, w: 200, h: 70, label: 'VIP-переговорная', capacity: 8 },
    ],
    desks: [
      { id:'P1', x:260, y:40, tag:'окно' },{ id:'P2', x:330, y:40, tag:'окно' },{ id:'P3', x:400, y:40, tag:'окно' },
      { id:'P4', x:260, y:120 },{ id:'P5', x:330, y:120 },{ id:'P6', x:400, y:120 },
      { id:'P7', x:260, y:200 },{ id:'P8', x:330, y:200 },{ id:'P9', x:400, y:200 },
      { id:'P10', x:260, y:275 },{ id:'P11', x:330, y:275 },{ id:'P12', x:400, y:275 },
    ],
    features: [
      { x: 480, y: 30, w: 60, h: 290, label: '🏋️', fill: '#dbeafe' },
    ],
    windows: [{ x1: 250, y1: 10, x2: 540, y2: 10, side: 'top' }],
    doors: [{ x: 10, y: 175, side: 'left' }],
  },
};

// Window indicator
function WindowMarker({ x1, y1, x2, y2 }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60a5fa" strokeWidth={4} strokeDasharray="12 6" />
      <text x={(x1+x2)/2} y={y1 < 50 ? y1 - 4 : y1 + 14} textAnchor="middle" fontSize={8} fill="#60a5fa" fontWeight={600}>🪟 окна</text>
    </g>
  );
}

// Door indicator
function DoorMarker({ door }) {
  const size = 18;
  let x = door.x, y = door.y;
  return (
    <g>
      <rect x={x - size/2} y={y - size/2} width={size} height={size} rx={3} fill="#fbbf24" stroke="#f59e0b" strokeWidth={1.5} />
      <text x={x} y={y + 3.5} textAnchor="middle" fontSize={10}>🚪</text>
    </g>
  );
}

// Desk component
function Desk({ desk, isSelected, isOccupied, onClick, interactive }) {
  const w = 50, h = 50;
  let fill = '#ffffff';
  let stroke = '#d1d5db';
  let textColor = '#374151';
  let cursor = interactive ? 'pointer' : 'default';

  if (isOccupied) {
    fill = '#f3f4f6'; stroke = '#d1d5db'; textColor = '#9ca3af'; cursor = 'not-allowed';
  } else if (isSelected) {
    fill = '#004d43'; stroke = '#003d35'; textColor = '#ffffff';
  } else if (interactive) {
    fill = '#e6f2f0'; stroke = '#004d43';
  }

  return (
    <g onClick={!isOccupied && interactive ? onClick : undefined} style={{ cursor }}>
      <rect x={desk.x} y={desk.y} width={w} height={h} rx={6} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <rect x={desk.x + 12} y={desk.y + 8} width={26} height={16} rx={2} fill={isSelected ? '#ffffff40' : '#e5e7eb'} stroke={isSelected ? '#ffffff60' : '#d1d5db'} strokeWidth={0.8} />
      <circle cx={desk.x + 25} cy={desk.y + 40} r={6} fill={isOccupied ? '#d1d5db' : isSelected ? '#ffffff60' : '#e6f2f0'} stroke={stroke} strokeWidth={0.8} />
      <text x={desk.x + 25} y={desk.y + h + 14} textAnchor="middle" fontSize={9} fill={textColor} fontWeight={600}>{desk.id}</text>
      {desk.tag === 'окно' && !isSelected && !isOccupied && (
        <text x={desk.x + 48} y={desk.y + 10} fontSize={7} fill="#60a5fa" fontWeight={500}>🪟</text>
      )}
    </g>
  );
}

// Meeting Room component (clickable)
function MeetingRoom({ room, isSelected, onClick, interactive }) {
  let fill = room.label ? '#e6f2f0' : '#f3f4f6';
  let stroke = '#004d43';
  let cursor = interactive ? 'pointer' : 'default';

  if (isSelected) {
    fill = '#004d43'; stroke = '#003d35';
  } else if (interactive) {
    fill = '#c0ddd8'; stroke = '#004d43';
  }

  return (
    <g onClick={interactive ? onClick : undefined} style={{ cursor }}>
      <rect x={room.x} y={room.y} width={room.w} height={room.h} rx={8} fill={fill} stroke={stroke} strokeWidth={2} strokeDasharray={interactive ? '' : '6 3'} />
      <text x={room.x + room.w/2} y={room.y + room.h/2 - 6} textAnchor="middle" dominantBaseline="middle" fontSize={11} fill={isSelected ? '#ffffff' : '#004d43'} fontWeight={600}>{room.label}</text>
      <text x={room.x + room.w/2} y={room.y + room.h/2 + 10} textAnchor="middle" fontSize={9} fill={isSelected ? '#c0ddd8' : '#6b7280'}>до {room.capacity} чел.</text>
    </g>
  );
}

export default function FloorPlan({ coworkingId, interactive = false, selectedSeat, selectedType, onSelectSeat, compact = false }) {
  const plan = FLOOR_PLANS[coworkingId];
  if (!plan) return <div className="text-gray-400 text-center py-8">Схема зала недоступна</div>;

  const occupiedSeats = plan.desks
    .filter((_, i) => (coworkingId * 3 + i * 7) % 5 === 0)
    .map(d => d.id);

  const handleDeskClick = (deskId) => {
    if (onSelectSeat) onSelectSeat(deskId, 'desk');
  };

  const handleRoomClick = (roomId) => {
    if (onSelectSeat) onSelectSeat(roomId, 'meeting_room');
  };

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${plan.width} ${plan.height + 30}`}
        className="w-full"
        style={{ maxHeight: compact ? 280 : 420, minWidth: compact ? 350 : 450 }}
      >
        {/* Rooms */}
        {plan.rooms.map((r, i) => (
          <g key={`room-${i}`}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={8} fill={r.fill} stroke={r.stroke} strokeWidth={1.5} />
            {r.label && <text x={r.x + r.w/2} y={r.y + r.h/2} textAnchor="middle" dominantBaseline="middle" fontSize={11} fill="#004d43" fontWeight={600}>{r.label}</text>}
          </g>
        ))}

        {/* Windows */}
        {(plan.windows || []).map((w, i) => <WindowMarker key={`win-${i}`} {...w} />)}

        {/* Feature areas */}
        {plan.features.map((f, i) => (
          <g key={`feat-${i}`}>
            <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={8} fill={f.fill} stroke="#e5e7eb" strokeWidth={1} />
            <text x={f.x + f.w/2} y={f.y + f.h/2} textAnchor="middle" dominantBaseline="middle" fontSize={10} fill="#6b7280" fontWeight={500}>{f.label}</text>
          </g>
        ))}

        {/* Meeting rooms (bookable) */}
        {(plan.meetingRooms || []).map(room => (
          <MeetingRoom
            key={room.id}
            room={room}
            isSelected={selectedSeat === room.id && selectedType === 'meeting_room'}
            onClick={() => handleRoomClick(room.id)}
            interactive={interactive}
          />
        ))}

        {/* Desks */}
        {plan.desks.map(desk => (
          <Desk
            key={desk.id}
            desk={desk}
            isSelected={selectedSeat === desk.id && selectedType === 'desk'}
            isOccupied={occupiedSeats.includes(desk.id)}
            onClick={() => handleDeskClick(desk.id)}
            interactive={interactive}
          />
        ))}

        {/* Doors */}
        {(plan.doors || []).map((d, i) => <DoorMarker key={`door-${i}`} door={d} />)}
      </svg>

      {/* Legend */}
      <div className={`flex flex-wrap items-center justify-center gap-3 mt-2 ${compact ? 'text-[10px]' : 'text-xs'} text-gray-500`}>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded border border-brand-600 bg-brand-50 inline-block"></span> Свободно</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-gray-200 border border-gray-300 inline-block"></span> Занято</span>
        {interactive && <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-brand-600 inline-block"></span> Выбрано</span>}
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded border-2 border-brand-600 bg-brand-100 inline-block"></span> Переговорная</span>
        <span className="flex items-center gap-1">🪟 У окна</span>
        <span className="flex items-center gap-1">🚪 Вход</span>
      </div>
    </div>
  );
}

export { FLOOR_PLANS };
