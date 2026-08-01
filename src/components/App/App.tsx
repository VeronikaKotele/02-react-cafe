import css from './App.module.css';
import CafeInfo from '../CafeInfo/CafeInfo';
import VoteOptions from '../VoteOptions/VoteOptions';
import VoteStats from '../VoteStats/VoteStats';
import Notification from '../Notification/Notification';
import { useState } from 'react';
import type { Votes } from '../../types/votes';
import type { VoteType } from '../../types/votes';

export default function App() {
  const [votes, setVotes] = useState<Votes>({ good: 0, neutral: 0, bad: 0 });

  const handleVote = (type: VoteType) => {
    const newVotes = { ...votes };
    switch (type) {
      case 'good':
        newVotes.good += 1;
        break;
      case 'neutral':
        newVotes.neutral += 1;
        break;
      case 'bad':
        newVotes.bad += 1;
        break;
    }
    setVotes(newVotes);
  };

  const resetVotes = () => {
    setVotes({ good: 0, neutral: 0, bad: 0 });
  };

  const totalVotes = votes.good + votes.neutral + votes.bad;
  const goodRate = totalVotes > 0 ? votes.good / totalVotes : 0;

  return (
    <div className={css.app}>
      <CafeInfo />
      <VoteOptions
        onVote={handleVote}
        onReset={resetVotes}
        canReset={votes.good > 0 || votes.neutral > 0 || votes.bad > 0}
      />
      {totalVotes === 0 ? (
        <Notification message="No feedback yet" />
      ) : (
        <VoteStats
          votes={votes}
          totalVotes={totalVotes}
          positiveRate={goodRate}
        />
      )}
    </div>
  );
}
