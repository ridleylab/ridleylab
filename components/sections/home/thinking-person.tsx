import { cn } from "@/lib/utils";
import styles from "./thinking-person.module.css";

interface ThinkingPersonProps {
  className?: string;
}

export default function ThinkingPerson({ className }: ThinkingPersonProps) {
  return (
    <div
      className={cn(styles.frame, className)}
      role="img"
      aria-label="Animasi siluet orang duduk berpikir dengan balon pikiran: Harus mulai dari mana dulu ya?"
    >
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.ground} />
        <div className={styles.pivot}>
          <div className={cn(styles.part, styles.far, styles.rock)} />
          <div className={styles.legFar}>
            <div className={cn(styles.part, styles.far, styles.thigh)}>
              <div className={cn(styles.part, styles.far, styles.shin)} />
            </div>
          </div>
          <div className={cn(styles.part, styles.torso)} />
          <div className={styles.legNear}>
            <div className={cn(styles.part, styles.thigh)}>
              <div className={cn(styles.part, styles.shin)} />
            </div>
          </div>
          <div className={styles.head} />
          <div className={cn(styles.part, styles.arm)} />
          <div className={cn(styles.part, styles.fore)} />
          <div className={cn(styles.part, styles.fist)} />
          <div className={cn(styles.dot, styles.d1)} />
          <div className={cn(styles.dot, styles.d2)} />
          <div className={cn(styles.dot, styles.d3)} />
          <div className={styles.cloud}>
            <div className={styles.txt}>
              <div className={cn(styles.t, styles.t1)}>Harus mulai dari</div>
              <div className={cn(styles.t, styles.t2)}>mana dulu ya?</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
