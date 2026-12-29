import { MAX_LIVES } from '../lib/game-state';
import { Icon } from './Art';

export default function StickyLives({ lives, streak }) {
  return <div className="stats">
    <span className="streak"><Icon name="fire" size={17} />{streak} <span>streak</span></span>
    <span className="lives" role="img" aria-label={lives + ' lives remaining'}>
      {Array.from({ length: MAX_LIVES }, (_, i) => <span className={i >= lives ? 'spent' : ''} key={i}><Icon name="heart" filled={i < lives} size={18} /></span>)}
    </span>
  </div>;
}
