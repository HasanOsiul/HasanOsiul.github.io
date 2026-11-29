import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Homestead, VillageRoad} from '../bg/Village';
import {HouseRoom, Bazaar, Office, GoldShop} from '../bg/Interiors';

const tiles: [string, React.ReactNode][] = [
  ['homestead past evening', <Homestead t={0} era={0} sky="evening" fire={1} lamp />],
  ['homestead later sunset', <Homestead t={0} era={1} sky="sunset" />],
  ['room night', <HouseRoom t={0} night />],
  ['bazaar', <Bazaar t={0} />],
  ['road evening', <VillageRoad sky="evening" />],
  ['office', <Office t={0} />],
  ['gold shop', <GoldShop t={0} />],
  ['homestead wedding', <Homestead t={0} era={0.8} sky="day" garland />],
  ['homestead night', <Homestead t={0} era={0} sky="night" lamp />],
];

export const BgTest: React.FC = () => (
  <AbsoluteFill style={{background: '#222'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {tiles.map(([name, node], i) => (
        <g key={name} transform={`translate(${(i % 3) * 640} ${Math.floor(i / 3) * 360}) scale(0.3333)`}>
          <svg x={0} y={0} width={1920} height={1080} viewBox="0 0 1920 1080">
            {node}
          </svg>
          <text x={30} y={80} fontSize={60} fill="#fff" stroke="#000" strokeWidth={2}>{name}</text>
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);
