import styles from "./page.module.css";
import localFont from "next/font/local";

// מסלול יחסי מהקובץ app/design/page.tsx אל public/fonts
const masada = localFont({
  src: [
    {
      path: "../../public/fonts/Masada-Book.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Masada-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Masada-Demi.woff2",
      weight: "550",
      style: "normal",
    },
    {
      path: "../../public/fonts/Masada-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-masada",
});

// משתנה בשביל ה-boat מהתקייה public
const boat = "/boat.svg";

export default function DesignPage() {
  return (
    <div className={`${styles.wrapper} ${masada.variable}`}>
      <div className={styles.container}>

        {/* ==== Boats Row Top ==== */}
        <div className={styles.boatsRow}>
          <img src="/boat.svg" className={styles.boatIcon} alt="boat" />
          <img src="/boat.svg" className={styles.boatIcon} alt="boat" />
          <img src="/boat.svg" className={styles.boatIcon} alt="boat" />
        </div>

        {/* ==== Title ==== */}
        <h1 className={styles.mainTitle}>DoaGami</h1>

        {/* ==== Subtitle ==== */}
        <p className={styles.subtitle}>
          .Fold. Learn. Create
          <br />
          Step by Step
        </p>

        {/* ==== Boats Row Bottom ==== */}
        <div className={styles.boatsRow}>
          <img src="/boat.svg" className={styles.boatIcon} alt="boat" />
          <img src="/boat.svg" className={styles.boatIcon} alt="boat" />
          <img src="/boat.svg" className={styles.boatIcon} alt="boat" />
        </div>

        {/* ==== Product Team Frame ==== */}
        <div className={styles.sectionFrame}>צוות המוצר</div>

        {/* ==== Design Team ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>צוות העיצוב</h2>

          <div className={styles.designGrid}>
            <div className={styles.designName}>אניה רובינשטיין</div>
            <div className={styles.designRole}>כתיבה</div>

            <div className={styles.designName}>שחר בן שימול</div>
            <div className={styles.designRole}>חויית ux</div>

            <div className={styles.designName}>רומי באוך</div>
            <div className={styles.designRole}>טיפוגרפיה</div>

            <div className={styles.designName}>אביה דרוזין</div>
            <div className={styles.designRole}>סידור וניהול הפרויקט</div>
          </div>
        </section>

        {/* ==== Dev Team ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>צוות תכנות</h2>

          <div className={styles.designGrid}>
            <div className={styles.designName}>יונתן גן</div>
            <div className={styles.designRole}>פרונט</div>

            <div className={styles.designName}>נדב נבון</div>
            <div className={styles.designRole}>בק אנד</div>

            <div className={styles.designName}>יובל רוזנטל</div>
            <div className={styles.designRole}>פול סטק</div>
          </div>
        </section>

        {/* ==== External Advisors ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>יועצים חיצוניים</h2>

          <div className={styles.designGrid}>
            <div className={styles.designName}>אילן גריבי</div>
            <div className={styles.designRole}>
              אמן אוריגמי ומעצב, מייסד-שותף ומנהיג את ארגון &quot;אוריגמישראל&quot;
            </div>

            <div className={styles.designName}>פרופ׳ איב גורדון</div>
            <div className={styles.designRole}>ראייה מחושבת</div>
          </div>
        </section>

        {/* ==== About Us ==== */}
        <section className={`${styles.sectionBlock} ${styles.aboutSection}`}>
          <div className={styles.sectionFrame}>מי אנחנו?</div>

          <div className={styles.aboutText}>
            <span>
              DuoGami זו אפליקציה חדשנית ללימוד אוריגמי בכל רמה, החל ממתחילים ועד מתקדמים וכל זאת ישר מהטלפון!
            </span>
            <span>
              המוצר שלנו הופך את אמנות האוריגמי לנגישה, אינטראקטיבית ומהנה, כמו שדולינגו עושה לשפות.
            </span>
          </div>
        </section>

        {/* ==== Core Values ==== */}
        <section className={styles.valuesSection}>

          <h2 className={styles.sectionTitle}>ערכים <br /> מרכזיים</h2>

          <div className={styles.valuesWrapper}>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
                חוויית למידה דרך אתגרים ומשחקים (Gamification)
              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
                התאמה אישית לאורך הדרך לפי רמת המשתמש והתקדמותו
              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
                ספריית דגמים מתעדכנת: מיצירות בסיסיות ועד יצירות מורכבות
              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
                התאמת תרגילים בהתאם לרמת המשתמש באמצעות AI
              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
                מבוססת על מודל “פרימיום”
              </div>
              <div className={styles.valueDot}></div>
            </div>

          </div>
        </section>

                {/* ==== Categories ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>קטגוריות</h2>

          <div className={styles.designGrid}>
            {/* Left column (right-aligned in RTL) */}
            <div className={styles.designName}>בעלי חיים</div>
            <div className={styles.designRole}>ציפורים, דגים, חרקים, יונקים, זוחלים וכו׳.</div>

            <div className={styles.designName}>צמחים וטבע</div>
            <div className={styles.designRole}>פרחים, עלים,<br /> עצים, פירות.</div>

            <div className={styles.designName}>
חפצים ופריטים יומיומיים            </div>
            <div className={styles.designRole}>קופסאות, כוכבים, סירות, בגדים, קישוטים.</div>

            <div className={styles.designName}>
             אנשים ודמויות
            </div>
            <div className={styles.designRole}> דמויות אדם, בובות, פרצופים מעוצבים.</div>

            <div className={styles.designName}>
             פנטזיה ויצורים מיתולוגיים
            </div>
            <div className={styles.designRole}>  דרקונים, חד־קרן, <br />עוף החול, מפלצות.
          </div>
          </div>
        </section>

        {/* ==== רקע, מניעים ומטרות ==== */}
        <section className={`${styles.sectionBlock} ${styles.aboutSection}`}>
          <div className={styles.sectionFrame}>רקע, מניעים ומטרות</div>

          <div className={styles.aboutText}>
            <span>
אמנות האוריגאמי מצריכה דייקנות רבה. בני אדם רבים אשר מעוניינים ליצור משהו זקוקים להכוונה על מנת שידעו כיצד ליצור יצירה מסוימת אשר עולה על דעתם. אנו רוצים להנגיש אמנות זאת למספר רב של אנשים ככל הניתן.            </span>
            <span>
המצב בשוק כרגע לא מציע מגוון רחב של אופציות עבור המשתמש. רובן מציגות מוצר מאוד מיושן ולא אינטואיטיבי אשר לא מושך משתמשים רבים. סימן מרכזי לכך הוא שהן אינן מנצלות את ההזדמנויות שבינה מלאכותית מציעה.            </span>
          </div>
        </section>

        {/* ==== האפליקציות כיום בשוק ==== */}
        <section className={styles.valuesSection}>

          <h2 className={styles.sectionTitle}>האפליקציות כיום בשוק</h2>
          <div className={styles.valuesWrapper}>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
               מיושנות
              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
מבוססות על מדריכים טקסטואליים/תרשימים בלבד              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
לא אינטואיטיביות              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
אינן מנצלות את היכולות של בינה מלאכותית              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
לא קיים אלמנט קהילתי              </div>
              <div className={styles.valueDot}></div>
            </div>

          </div>
        </section>
        {/* ==== קהל היעד ==== */}
        <section className={`${styles.sectionBlock} ${styles.aboutSection}`}>
          <div className={styles.sectionFrame}>קהל היעד</div>

          <div className={styles.aboutText}>
            <span>
האפליקציה מיועדת לילדים ומבוגרים בעלי עניין בלמידה יצירתית, חוויתית ורגועה. הם מחפשים דרך לפתח תחביב, להביע יצירתיות, לפתח<br /> 
מוטוריקה עדינה, לשפר ריכוז ולהירגע.            </span>
          </div>
        </section>

        {/* ==== מאפיינים כללים ==== */}
        <section className={styles.valuesSection}>

          <h2 className={styles.sectionTitle}>מאפיינים כללים</h2>
          <div className={styles.valuesWrapper}>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
               גילאי 10+
              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
מחפשים פעילויות מרגיעות               </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
משתמשים באפליקציות למידה/הרגלים/תחביבים              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
אוהבים להתאמן ולפתח כישורים, מחפשים תחושת הישג              </div>
              <div className={styles.valueDot}></div>
            </div>

          </div>
        </section>

        <section className={`${styles.sectionBlock} ${styles.aboutSection}`}>
          <div className={styles.sectionFrame}>מידע נוסף</div>
        </section>
                {/* ==== מה אנחנו בונים? ==== */}
        <section className={styles.sectionBlock}>

          <h2 className={styles.sectionTitle}>מה אנחנו בונים?</h2>

            <div className={styles.longTextBlock}>
            <p>
            אפליקציה שבאה ללמד אנשים לעשות אוריגאמי בכל רמה בין אם הם מתחילים או עם רקע. היא מציעה שיעורים שבכל אחד ניתן לבנות צורה אחרת באמצעות סרטון הדרכה וליווי של בינה מלאכותית מותאמת למשתמש לפי ההיסטוריית שימוש שלו באפליקציה. 
            <br />
              הצורות יתחלקו לקטגוריות ולדרג קושי כדי שכל משתמש יוכל לבחור בעצמו אם הוא רוצה להתקדם ליצירות יותר מורכבות או להמשיך להתאמן על יצירות באותו הקושי כדי להתאמן.
            </p>
          </div>
        </section>

                 {/* ==== מה אנחנו לא בונים? ==== */}
        <section className={styles.sectionBlock}>

          <h2 className={styles.sectionTitle}>מה אנחנו<br /> לא בונים?</h2>

            <div className={styles.longTextBlock}>
            <p>
מספר הקטגוריות והפריטים בכל קטגוריה הוא סופי - המשתמש לא יכול להזין שם של יצירה אותה הוא רוצה ליצור ובהכרח למצוא אותה במאגר.              
            <br />
אפליקציה שקיפולי האורגימי בה נעשים באמצעות מסך המגע ולא באמצעות דף שהמשתמש מביא איתו.             </p>
          </div>
        </section>

                 {/* ==== תוכן ומידע ==== */}
        <section className={styles.sectionBlock}>

          <h2 className={styles.sectionTitle}>תוכן ומידע</h2>

            <div className={styles.longTextBlock}>
            <p>
תחילה, צוות המוצר יאסוף מספר רב של תכני אוריגמאי ויסווג אותם לקטגוריות. כאשר בכל קטגוריה יש מספר אפשרויות לאוריגאמי לפי רמות קושי. למשל קטגוריית בעלי חיים אשר תכיל - חתול, כלב, דולפין, ארמדילו, גמל שלמה, מרבה רגליים. התוכן יעודכן אחת לשבוע - צוות המוצר יסיר תוכן שאינו רלוונטי ויוסיף תכנים חדשים בהתאם לביקוש אצל             
            כל קטגוריה.
            <br />
            מאגר האפשרויות גדל עם הזמן, מתווספות עוד ועוד אפשרויות למשתמש אותן הוא יוכל לבחור לתרגל/ליצור. כלומר עבור כל קטגוריה המאגר גדל. התוכן נוצר על ידי צוות המוצר האחראי על מציאת הרעיונות לאפשרויות אוריגאמי חדשות והנגשתו באפליקציה. על צוות המוצר לאבחן תוך כדי השימוש מאילו יצירות המשתמש מרוצה יותר ומאילו פחות ובהתאם לכך להתאים את התוכן במוצר. 
            <br />  
            המידע היחידי אשר יהיה זקוק לאבטחה הינו אמצעי וביצוע התשלום עבור משתמשים אשר רכשו חבילת תוכן גדולה יותר (מודל פרימיום). כמו כן, המוצר ישמור על פרטיות המשתמש באשר ליצירות אותן הוא ביצע.
           <br />
           לא נדרש שילוב של תוכן ממקורות אחרים, לכל יצירה שצוות המוצר ירצה להוסיף למאגר הוא יצטרך לדעת את ההנחיות המתאימות ליצירה ו״להמיר״ אותן לאפליקציה - כלומר להוסיף את סדר הפעולות המתאים + אנימציה/סרטון רלוונטי/ת המסביר/ה כיצד לבצע כל קיפול.
            </p>
          </div>
        </section>
        {/* ==== שפה עיצובית ==== */}
        <section className={`${styles.sectionBlock} ${styles.aboutSection}`}>
          <div className={styles.sectionFrame}>שפה עיצובית</div>

          <div className={styles.aboutText}>
            <span>
              האפליקציה שואפת להפוך את אמנות האוריגמי לחוויה עכשווית, נגישה ומרגשת. העיצוב הגרפי הוא כלי מרכזי בהעברת הערכים האלה שילוב בין מסורת ודיוק לבין חדשנות, רוגע והתפתחות אישית. <br /> בעזרת שפה חזותית נקייה, צבעוניות רגועה ואלמנטים יפניים, אנו יוצרים חיבור בין עולם האוריגמי הקלאסי לבין סביבה דיגיטלית עכשווית שמעודדת סבלנות, קהילה ויצירה.
            </span>
          </div>
        </section>

                {/* ==== רפרנסים ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>רפרנסים</h2>

          <div className={styles.designGrid}>
            {/* Left column (right-aligned in RTL) */}
            <div className={styles.designName}>יפן</div>
            <div className={styles.designRole}>פשטות, איזון, ניקיון צורני, וחיבור לטבע.</div>

            <div className={styles.designName}>מינימליזם</div>
            <div className={styles.designRole}>שימוש בחלל ריק, קווים עדינים וצבעוניות מאופקת המדגישה את התוכן ולא משתלטת עליו.</div>

            <div className={styles.designName}>תרבות הפנאי ומלאכות ישנות</div>
            <div className={styles.designRole}>עבודות יד, המעבירות את רעיון היצירה האישית והמדיטטיבית.</div>

            <div className={styles.designName}>פיתוח עצמי 
וקידום אישי             </div>
            <div className={styles.designRole}>הדגשת התהליך ולא רק התוצאה, כל קיפול הוא צעד בלמידה ובהתפתחות.</div>
          </div>
        </section>
                 {/* ====  ==== */}
        <section className={styles.sectionBlock}>

            <div className={styles.longTextBlock}>
            <p>
יצאנו לחקר מתוך חשיבה על עולמות של תרבות הפנאי, חזרתם של מלאכות ישנות לתרבות, לקחנו השראה מתוך התרבות היפנית ומעיצוב מנימליסטי מתוך מחשבה על חידוש מסורת ישנה וליצור שפה עיצובית שהיא מודרנית. אנחנו תופסים מהמשתמשים אנשים חושבים ועצמאים שאוהבים את הנוסטלגיה ובאותה נשימה נלהבים מהחדשנות ונתנו את האופציה של שימוש עזר בAI.            
            </p>
          </div>
        </section>
                {/* ==== רכיבים ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>רכיבים</h2>

          <div className={styles.designGrid}>
            {/* Left column (right-aligned in RTL) */}
            <div className={styles.designName}>עיצוב מנימליסטי</div>
            <div className={styles.designRole}>הכחול בא להעביר תחושת חדשנות, מתוך המלאכה אנחנו יוצרים משהו טרנדי. ליצור מרחב של שקט והתפתחות בתוך סט אפ שנותן תחושת שייכות וחדשנות,
קווים פשוטים ונקיים.            </div>

            <div className={styles.designName}>איורים</div>
            <div className={styles.designRole}>איורי אוריגמי פשוטים.</div>

            <div className={styles.designName}>לוגו</div>
            <div className={styles.designRole}>טיפוגרפי, שם המוצר.</div>
          </div>
        </section>

              {/* ==== טכנולוגיה ==== */}
        <section className={`${styles.sectionBlock} ${styles.aboutSection}`}>
          <div className={styles.sectionFrame}>טכנולוגיה</div>

          <div className={styles.aboutText}>
            <span>
          הדאטה שאיתו נעבוד יהיה רשימת לומדים (משתמשים),   דגמי אוריגמי ושלבים ללמידה ותרגול ומיומנות קיפול. בנוסף נשתמש במיומנויות קיפול ותרגילים כדי לעקוב אחרי ההתקדמות של 
          כל משתמש.  </span>
          </div>
        </section>

        {/* ==== User: Proprites ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>User: Proprites</h2>

          <div className={styles.designGrid}>
            {/* Left column (right-aligned in RTL) */}
            <div className={styles.designNameEN}>&lt;String&gt;</div>
            <div className={styles.designRoleEN}>Name</div>
            
            <div className={styles.designNameEN}>&lt;Number&gt;</div>
            <div className={styles.designRoleEN}>Level</div>

            <div className={styles.designNameEN}>&lt;List of PNGs&gt;</div>
            <div className={styles.designRoleEN}>Post-list</div>

            <div className={styles.designNameEN}>&lt;dictionary <br /> Skill_ID:Mastery _level(number)&gt;</div>
            <div className={styles.designRoleEN}>Skill-Proficiency</div>

            <div className={styles.designNameEN}>&lt;dictionary Skill_ID:Last_Dat e_Used&gt;</div>
            <div className={styles.designRoleEN}>Last-trained</div>

          </div>
        </section>

                {/* ==== Skill: Proprites ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>Skill: Proprites</h2>

          <div className={styles.designGrid}>
            {/* Left column (right-aligned in RTL) */}
            <div className={styles.designNameEN}>&lt;Number&gt;</div>
            <div className={styles.designRoleEN}>Skill-ID</div>
            
            <div className={styles.designNameEN}>&lt;string&gt;</div>
            <div className={styles.designRoleEN}>Name</div>

            <div className={styles.designNameEN}>&lt;number&gt;</div>
            <div className={styles.designRoleEN}>Level</div>

            <div className={styles.designNameEN}>&lt;List of skill_ID&gt;</div>
            <div className={styles.designRoleEN}>Prerequisites</div>

          </div>
        </section>

           {/* ==== Model: Proprites ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>Model: Proprites</h2>

          <div className={styles.designGrid}>
            {/* Left column (right-aligned in RTL) */}
            <div className={styles.designNameEN}>&lt;string&gt;</div>
            <div className={styles.designRoleEN}>Name</div>
            
            <div className={styles.designNameEN}>&lt;string&gt;</div>
            <div className={styles.designRoleEN}>Category</div>

            <div className={styles.designNameEN}>&lt;number&gt;</div>
            <div className={styles.designRoleEN}>Difficulty</div>

            <div className={styles.designNameEN}>&lt;number&gt;</div>
            <div className={styles.designRoleEN}>Number Of Steps</div>

            <div className={styles.designNameEN}>&lt;List of Skill_ID&gt;</div>
            <div className={styles.designRoleEN}>Required-Skills</div>

            <div className={styles.designNameEN}>&lt;Skill_Id&gt;</div>
            <div className={styles.designRoleEN}>Primary-Skill</div>

          </div>
        </section>
        
                {/* ==== Step: Proprites ==== */}
        <section className={styles.sectionBlock}>
          <h2 className={styles.sectionTitle}>Step: Proprites</h2>

          <div className={styles.designGrid}>
            {/* Left column (right-aligned in RTL) */}
            <div className={styles.designNameEN}>&lt;number&gt;</div>
            <div className={styles.designRoleEN}>Model_id</div>
            
            <div className={styles.designNameEN}>&lt;number&gt;</div>
            <div className={styles.designRoleEN}>Step_number</div>

            <div className={styles.designNameEN}>&lt;string&gt;</div>
            <div className={styles.designRoleEN}>Instruction</div>

            <div className={styles.designNameEN}>&lt;PNG&gt;</div>
            <div className={styles.designRoleEN}>Instraction-visualition</div>

          </div>
        </section>
        {/* ==== מערכת התאמה אישית ==== */}
        <section className={`${styles.sectionBlock} ${styles.aboutSection}`}>
          <div className={styles.sectionFrame}>מערכת התאמה אישית</div>

          <div className={styles.aboutText}>
            <span>
              נצטרך לממש אלגוריתם מורכב שתפקידו לבנות מסלול למידה אופטימלי לכל משתמש. האלגוריתם יזהה את המיומנויות שבהן המשתמש חלש, או מיומנויות שחלים בהן ירידה בשליטה על בסיס ציון ותאריך הלימוד האחרון, וישבץ באופן דינמי דגמי אוריגמי, או &quot;משפטי תרגול ממוקדים&quot; (למשל: ׳תרגל את קיפול העמק׳ ) שמטרתם לחזק בדיוק את אותן המיומנויות החלשות, תוך הבטחה שהמשתמש עומד בדרישות הקדם של המיומנויות החדשות שנלמדות.
            </span>
          </div>
        </section>


                         {/* ==== כיצד זה עובד?  ==== */}
        <section className={styles.sectionBlock}>

          <h2 className={styles.sectionTitle}>כיצד זה <br /> עובד? </h2>

            <div className={styles.longTextBlock}>
            <ol>
            <li>
              זיהוי חולשות: המערכת סורקת את ה-Skill Proficiency של המשתמש.
            </li>

            <li>
              מציאת מועמדים לחיזוק:
              <ul>
                <li>חולשה: מיומנות שהציון שלה נמוך מ-X.</li>
                <li>
                  שכחה (SRS): מיומנות שהציון שלה בינוני, אבל ה-Last_Trained שלה רחוק
                  מדי (כלומר, הגיע הזמן לחזור עליה לפני שתישכח).
                </li>
              </ul>
            </li>

            <li>
              בחירת התוכן:
              <ul>
                <li>
                  אם נמצאה מיומנות חלשה/נשכחת, המערכת בוחרת דגם (Model) שלא נפתר עדיין,
                  אשר דורש ומחזק את המיומנות הספציפית הזו (Primary Skill בתוך השלבים).
                </li>
                <li>לחלופין, היא מייצרת &quot;משפט תרגול&quot;  שמבודד את הקיפול הזה.</li>
              </ul>
            </li>
          </ol>

          </div>
        </section>


        {/* ==== בעיות, חששות ושאלות פתוחות ==== */}
        <section className={styles.valuesSection}>

          <div className={styles.sectionFrame}>בעיות, חששות ושאלות פתוחות</div>
          <div className={styles.valuesWrapper}>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
               בעיה אפשרית אחת היא הוספת תוכן תמידית על מנת לשמור את המשתמשים הנוכחיים מעוניינים במוצר. 
              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
                חשש מרכזי הוא רווחיות המוצר. זאת בשביל לתגמל את הצוות העובד על המוצר - על מנת להתמודד עם זה נרצה שהמוצר שלנו יכיל פרסומות (בתדירות נמוכה ככל הניתן) + תכניות בתשלום למשתמשים הפותחות בפניהם עוד תוכן של המוצר. 
              </div>
              <div className={styles.valueDot}></div>
            </div>

            <div className={styles.valueRow}>
              <div className={styles.valueText}>
                סכנה אפשרית היא שהמשתמשים יאבדו עניין במוצר בין אם עקב הפרסומות ובין אם בגלל שהתוכן לא יהיה מספיק חדשני ומעניין בשלב מסוים. איבוד משתמשים יוביל לאובדן הכנסות דבר העלול להוביל לקריסת המוצר.
              </div>
              <div className={styles.valueDot}></div>
            </div>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <img 
            src="/Vector 13.png" 
            alt="origami" 
            className={styles.origamiImage}
          />
        </section>


      </div>
    </div>
  );
}
