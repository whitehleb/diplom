import React, { useEffect, useState } from 'react';
import { YMaps, Map, Placemark, ZoomControl, TypeSelector, GeolocationControl } from '@pbe/react-yandex-maps';
import api from './api';
import { motion } from 'framer-motion';

export default function MapPage() {
  const [coworkings, setCoworkings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Координаты центра Екатеринбурга
  const ekbCenter = [56.8389, 60.6057];

  useEffect(() => {
    api.get('coworkings/')
      .then(res => {
        setCoworkings(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка загрузки", err);
        setLoading(false);
      });
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[80vh] flex flex-col"
    >
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Карта коворкингов Екатеринбурга</h1>
          <p className="text-gray-500 text-sm mt-1">
            Найдено {coworkings.length} пространств
          </p>
        </div>
      </div>

      <div className="flex-1 w-full bg-gray-100 relative min-h-[600px]">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-brand-600 font-medium">Загрузка карты...</span>
          </div>
        ) : (
          <YMaps query={{ apikey: 'efbd5a57-0aed-478f-8ad2-6f296316bf8a', lang: 'ru_RU' }}> 
            <Map 
              defaultState={{ center: ekbCenter, zoom: 12 }} 
              width="100%" 
              height="100%"
              className="absolute inset-0 w-full h-full"
            >
              <ZoomControl options={{ float: 'right' }} />
              <GeolocationControl options={{ float: 'left' }} />
              <TypeSelector options={{ float: 'right' }} />
              
              {coworkings.map(coworking => {
                // Если координат нет, используем центр города со случайным сдвигом
                const cords = (coworking.latitude && coworking.longitude) 
                  ? [coworking.latitude, coworking.longitude] 
                  : [ekbCenter[0] + (Math.random() - 0.5) * 0.05, ekbCenter[1] + (Math.random() - 0.5) * 0.05];

                // Находим минимальную цену для отображения в метке
                const dailyTariffs = coworking.tariffs?.filter(t => t.period === 'DAILY') || [];
                const minPrice = dailyTariffs.length > 0 
                  ? Math.min(...dailyTariffs.map(t => t.price)) 
                  : (coworking.tariffs?.length > 0 ? coworking.tariffs[0].price : 'По запросу');

                const imageHtml = coworking.image_url 
                  ? `<img src="${coworking.image_url}" style="width:100%;height:120px;object-fit:cover;border-radius:8px;margin-bottom:8px;"/>` 
                  : `<div style="width:100%;height:120px;background:#E5E7EB;border-radius:8px;margin-bottom:8px;display:flex;align-items:center;justify-content:center;color:#9CA3AF;">Нет фото</div>`;

                const balloonBody = `
                  <div style="font-family: inherit; width: 220px; padding-bottom: 4px;">
                    ${imageHtml}
                    <p style="font-size: 13px; color: #4B5563; margin-bottom: 12px; line-height: 1.4;">${coworking.address}</p>
                    <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E5E7EB; padding-top: 12px;">
                      <div>
                        <span style="font-size: 11px; color: #9CA3AF; text-transform: uppercase; font-weight: 600; display: block; margin-bottom: 2px;">Цена от</span>
                        <span style="font-weight: 700; color: #004d43; font-size: 16px;">${minPrice}₽</span>
                      </div>
                      <a href="/coworking/${coworking.id}" style="background-color: #004d43; color: white; padding: 8px 14px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 500; display: inline-block; transition: background 0.2s;">К брони</a>
                    </div>
                  </div>
                `;

                return (
                  <Placemark
                    key={coworking.id}
                    geometry={cords}
                    properties={{
                      balloonContentHeader: `<div style="font-weight:bold; color:#1F2937; font-size:16px; margin-bottom:4px; padding-top:4px;">${coworking.name}</div>`,
                      balloonContentBody: balloonBody,
                      hintContent: coworking.name
                    }}
                    options={{
                      preset: 'islands#darkGreenDotIcon',
                      hideIconOnBalloonOpen: false
                    }}
                    modules={['geoObject.addon.balloon', 'geoObject.addon.hint']}
                  />
                );
              })}
            </Map>
          </YMaps>
        )}
      </div>
    </motion.div>
  );
}
