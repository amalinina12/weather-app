import type { WeatherSceneType } from '../utils/weatherHelpers';
import './WeatherAnimation.css';

interface WeatherAnimationProps {
  scene: WeatherSceneType;
  label: string;
}

export function WeatherAnimation({ scene, label }: WeatherAnimationProps) {
  return (
    <div
      className={`weather-scene scene-${scene}`}
      role="img"
      aria-label={label}
    >
      {scene === 'clear' && (
        <div className="sun-wrapper">
          <div className="sun-rays" />
          <div className="sun-core" />
        </div>
      )}

      {scene === 'partly-cloudy' && (
        <>
          <div className="sun-wrapper sun-small">
            <div className="sun-rays" />
            <div className="sun-core" />
          </div>
          <div className="cloud cloud-front" />
        </>
      )}

      {scene === 'cloudy' && (
        <>
          <div className="cloud cloud-back" />
          <div className="cloud cloud-front" />
        </>
      )}

      {scene === 'fog' && (
        <div className="fog-layers">
          <span className="fog-line fog-1" />
          <span className="fog-line fog-2" />
          <span className="fog-line fog-3" />
        </div>
      )}

      {scene === 'rain' && (
        <>
          <div className="cloud cloud-dark" />
          <div className="rain-drops">
            <span className="drop d1" />
            <span className="drop d2" />
            <span className="drop d3" />
            <span className="drop d4" />
            <span className="drop d5" />
          </div>
        </>
      )}

      {scene === 'snow' && (
        <>
          <div className="cloud cloud-front" />
          <div className="snow-flakes">
            <span className="flake f1">❄</span>
            <span className="flake f2">❄</span>
            <span className="flake f3">❄</span>
            <span className="flake f4">❄</span>
          </div>
        </>
      )}

      {scene === 'thunderstorm' && (
        <>
          <div className="lightning-flash" />
          <div className="cloud cloud-storm" />
          <div className="lightning-bolt">⚡</div>
          <div className="rain-drops">
            <span className="drop d1" />
            <span className="drop d3" />
            <span className="drop d5" />
          </div>
        </>
      )}
    </div>
  );
}