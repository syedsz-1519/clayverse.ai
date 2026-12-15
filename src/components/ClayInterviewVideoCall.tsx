import { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../lib/audioEngine';
import ClayMotionMascot from './ClayMotionMascot';

export const DEFAULT_MOCK_INTERVIEW_QUESTIONS = [
  'Explain overfitting and how you would detect it.',
  'Describe how you would design a vector database for RAG.',
  'Explain the difference between supervised and unsupervised learning.',
];

interface ClayInterviewVideoCallProps {
  questions?: string[];
  lang?: string;
  className?: string;
  autoStart?: boolean;
}

export default function ClayInterviewVideoCall({
  questions = DEFAULT_MOCK_INTERVIEW_QUESTIONS,
  lang = 'en',
  className = '',
  autoStart = false,
}: ClayInterviewVideoCallProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isActive, setIsActive] = useState(autoStart);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Request the learner's camera. Falls back to a placeholder tile when unavailable.
  useEffect(() => {
    let cancelled = false;
    let local: MediaStream | null = null;
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then((s) => {
          if (cancelled) {
            s.getTracks().forEach((track) => track.stop());
            return;
          }
          local = s;
          setStream(s);
          setCameraReady(true);
        })
        .catch(() => {
          if (!cancelled) setCameraReady(false);
        });
    }
    return () => {
      cancelled = true;
      if (local) {
        local.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Attach the stream to the learner video element.
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  // Stop any speech when the component unmounts.
  useEffect(() => () => {
    audioEngine.stopSpeaking();
  }, []);

  // Cycle through the mock interview questions; each one is spoken by Clay.
  useEffect(() => {
    if (!isActive || index >= questions.length) {
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    // If speech synthesis is unavailable, move to the next question immediately.
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setIndex((i) => Math.min(i + 1, questions.length));
      return;
    }
    audioEngine.speak(questions[index], lang, () => {
      setIndex((i) => Math.min(i + 1, questions.length));
    });
  }, [isActive, index, questions, lang]);

  const currentQuestion = index < questions.length ? questions[index] : 'Call finished';

  return (
    <div className={`w-full ${className}`}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#BEFFDD]">MOCK INTERVIEW CALL</p>
        <button
          type="button"
          onClick={() => setIsActive((active) => !active)}
          className="rounded-md border-2 border-[#0B1020] bg-white px-3 py-1 text-xs font-bold shadow-[2px_2px_0_#0B1020] transition-transform hover:-translate-x-0.5 active:translate-x-0.5 active:shadow-[1px_1px_0_#0B1020]"
        >
          {isActive ? 'Stop call' : 'Start call'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Learner tile */}
        <div className="relative aspect-video overflow-hidden rounded-xl border-2 border-[#0B1020] bg-black">
          {cameraReady && stream ? (
            <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center px-2 text-center text-[10px] font-bold text-white/60">
              Camera unavailable
            </div>
          )}
          <span className="absolute bottom-2 left-2 rounded bg-[#0B1020]/70 px-2 py-0.5 text-[10px] font-bold text-white">You</span>
        </div>

        {/* Clay tile */}
        <div className="relative aspect-video overflow-hidden rounded-xl border-2 border-[#0B1020] bg-[#F7F5F0]">
          <div className="flex h-full w-full items-center justify-center">
            <ClayMotionMascot animation={isSpeaking ? 'teaching' : 'idle'} size={110} />
          </div>
          <span className="absolute bottom-2 left-2 rounded bg-[#0B1020]/70 px-2 py-0.5 text-[10px] font-bold text-white">Clay</span>
        </div>
      </div>

      <div className="mt-2 rounded-lg border-2 border-[#0B1020] bg-white p-3 shadow-[3px_3px_0_#0B1020]">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#414658]">CLAY ASKS</p>
        <p className="mt-1 text-sm font-bold text-[#0B1020]">{currentQuestion}</p>
      </div>
    </div>
  );
}
