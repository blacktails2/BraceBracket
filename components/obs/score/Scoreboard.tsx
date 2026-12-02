import { FC } from "react"

import { customImage } from "../../../custom/config"
import { Score, Setting } from "../../../libs/const"
import { Transition } from "../../parts/Transition"

import styles from "./Score.module.scss"

export const Scoreboard: FC<{ setting: Setting; score: Score }> = ({
  score,
}) => {
  // ラウンドとBest ofは「Round – Best of 5」のように1行にまとめて表示する
  const status = [score.round, score.matchType].filter(Boolean).join(" – ")

  return (
    <div className={`${styles.container} ${styles.custom}`}>
      {/*スコアボードのデザインの画像*/}
      <img className={styles.board} src={customImage.scoreboard} alt="" />
      {/*1Pスコア*/}
      <Transition keyName={`${score.p1.playerName}-${score.p1.score}`}>
        <div className={`${styles.score} ${styles.p1}`}>{score.p1.score}</div>
      </Transition>
      {/*2Pスコア*/}
      <Transition keyName={`${score.p2.playerName}-${score.p2.score}`}>
        <div className={`${styles.score} ${styles.p2}`}>{score.p2.score}</div>
      </Transition>
      <div className={`${styles.player} ${styles.p1}`}>
        <Transition keyName={`${score.p1.team}-${score.p1.playerName}`}>
          <div>
            {score.p1.team && (
              <span className={styles.team}>{score.p1.team}</span>
            )}
            <span className={styles.name}>{score.p1.playerName}</span>
          </div>
        </Transition>
      </div>
      <div className={`${styles.player} ${styles.p2}`}>
        <Transition keyName={`${score.p2.team}-${score.p2.playerName}`}>
          <div>
            {score.p2.team && (
              <span className={styles.team}>{score.p2.team}</span>
            )}
            <span className={styles.name}>{score.p2.playerName}</span>
          </div>
        </Transition>
      </div>
      <Transition keyName={status}>
        <div
          className={styles.round}
          style={{
            textTransform: score.uppercase ? "uppercase" : "none",
          }}
        >
          {status}
        </div>
      </Transition>
    </div>
  )
}
