import React from 'react';
import {Character, Pose} from '../char/Character';
import {Expr} from '../char/expressions';
import {HospitalBack, BedBack, BedFront} from '../bg/Hospital';

/** The ward with Rahim half-reclined in bed (same staging as the opening hook). */
export const Ward: React.FC<{rahim: Expr; rahimPose?: Pose; uid: string; children?: React.ReactNode; front?: React.ReactNode; rahimTalking?: boolean}> = ({rahim, rahimPose, uid, children, front, rahimTalking = false}) => (
  <g>
    <HospitalBack />
    <BedBack />
    <defs>
      <clipPath id={`${uid}-bedclip`}>
        <rect x={0} y={0} width={1920} height={655} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${uid}-bedclip)`}>
      <g transform="rotate(-14 690 640)">
        <Character who="rahimOld" uid={`${uid}-r`} x={690} y={931} scale={0.62} expr={rahim} pose={rahimPose ?? {l: {u: 6, f: 2}, r: {u: 6, f: 2}}} blinkOverride={rahim.eyeOpen > 0.1 ? undefined : 0} talking={rahimTalking} seed={2} gamchha={false} />
      </g>
    </g>
    <BedFront />
    {front}
    {children}
  </g>
);

/** Rahim's right forearm and hand resting on the blanket (for close-ups of hands). */
export const RestingHand: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -150 -20 L -10 -6 L -12 22 L -152 10 Z" fill="#c68a5c" stroke="#2b1d14" strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M -10 -10 C 14 -14 40 -6 46 6 C 50 16 30 24 8 22 C -4 20 -12 14 -12 6 Z" fill="#c68a5c" stroke="#2b1d14" strokeWidth={3.4} />
    <path d="M 18 -6 l 6 22 M 30 -4 l 4 20 M 40 0 l 2 14" stroke="#2b1d14" strokeWidth={1.6} opacity={0.7} />
  </g>
);
