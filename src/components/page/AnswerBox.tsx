import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import s from "./Page.module.css";

/** "Quick answer" block: a direct answer up top, readable by people and AI assistants. */
export function AnswerBox({ heading, text, flag }: { heading: string; text: string; flag?: string }) {
  return (
    <section aria-labelledby="answer-h" className={s.answerWrap}>
      <div className={s.answer}>
        <div>
          <div className={s.answerTag}>Quick answer</div>
          <h2 id="answer-h" className={s.answerH}>{heading}</h2>
        </div>
        <div>
          <p className={s.answerP}>{text}</p>
          {flag && SHOW_PLACEHOLDER_FLAGS && (
            <p style={{ margin: "16px 0 0" }}>
              <span className={s.flagInline}>{flag}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
