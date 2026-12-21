/**
 * The interview log. One object per loop; /interviews/ renders the tables and
 * computes every statistic from these rows, so the headline numbers can never
 * disagree with the table underneath them.
 *
 * Add entries in any order — the page sorts by date, newest first.
 *
 * Only `company`, `role`, `type`, `when`, `reached` and `outcome` are required.
 * Leave a field off rather than guessing at it; the stats skip unknowns and say
 * how many they skipped.
 */

/** How far the loop got before it ended. Order matters: it drives the funnel. */
export const STAGES = [
    'application',
    'oa',
    'phone',
    'onsite',
    'team-match',
    'offer',
] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_LABELS: Record<Stage, string> = {
    application: 'Application',
    oa: 'Online assessment',
    phone: 'Phone screen',
    onsite: 'Onsite',
    'team-match': 'Team match',
    offer: 'Offer',
};

export type Outcome = 'offer' | 'rejected' | 'withdrew' | 'no-response' | 'no-match';

/** How the loop started. The single most useful field for other candidates. */
export type Source = 'referral' | 'cold-apply' | 'recruiter' | 'career-fair';

export const SOURCE_LABELS: Record<Source, string> = {
    referral: 'Referral',
    'cold-apply': 'Cold application',
    recruiter: 'Recruiter reached out',
    'career-fair': 'Career fair',
};

export interface Interview {
    company: string;
    role: string;
    /** Team or org, if it was a specific one. */
    team?: string;
    type: 'full-time' | 'internship';
    /**
     * YYYY-MM. Drives sorting and the date column. Leave it off rather than
     * guessing: undated rows sort last and print "unrecorded", which is honest,
     * where an invented month would quietly become a fact on the page.
     */
    when?: string;
    source?: Source;
    /** Furthest stage reached. */
    reached: Stage;
    rounds?: number;
    outcome: Outcome;
    /** True when nobody ever closed the loop, whatever the outcome. */
    ghosted?: boolean;
    /** Slug of a post in src/content/writing/, if this loop has a write-up. */
    writeup?: string;
    /** One line. The part people actually read. */
    takeaway?: string;
}

export const interviews: Interview[] = [
    {
        company: 'Google',
        role: 'Software Engineer II (L3), New Grad 2026',
        type: 'full-time',
        when: '2026-05',
        source: 'cold-apply',
        // Passed hiring committee in June 2026, then five months in team match
        // with no team. The interview results stay valid for 18 months.
        reached: 'team-match',
        rounds: 4,
        outcome: 'no-match',
        writeup: 'four-rounds-at-google',
        takeaway:
            'Passed all four rounds and hiring committee, then five months in team match and no team. The results stay valid for 18 months.',
    },

    {
        company: 'AWS',
        role: 'SDE1',
        team: 'S3 Glacier',
        type: 'full-time',
        when: '2026-08',
        source: 'cold-apply',
        reached: 'onsite',
        rounds: 4,
        outcome: 'rejected',
        ghosted: true,
        writeup: 'four-rounds-at-amazon-seattle-hq',
        takeaway:
            'Flew to Seattle HQ for four rounds. The recruiter stopped replying; I found out by inference.',
    },

    {
        company: 'DeepInfra',
        role: 'SWE, experienced',
        team: 'Inference',
        type: 'full-time',
        when: '2026-04',
        source: 'cold-apply',
        reached: 'onsite',
        rounds: 5,
        outcome: 'rejected',
        writeup: 'five-rounds-at-deepinfra',
        takeaway:
            'Lost it on a hard tile-placement problem with a cofounder. Told the reason was seniority; still in touch with the team.',
    },

    {
        company: 'Adobe',
        role: 'Software Engineer Intern',
        team: 'Workfront, Reviews & Approvals',
        type: 'internship',
        when: '2024-11',
        source: 'cold-apply',
        reached: 'offer',
        outcome: 'offer',
        rounds: 3,
        writeup: 'three-rounds-at-adobe',
        takeaway:
            'Took it, and it converted into a SWE-II return offer with no second loop. One loop, two offers.',
    },

    {
        company: 'Bloomberg',
        role: '2026 Software Engineer',
        team: 'New York',
        type: 'full-time',
        when: '2025-12',
        source: 'cold-apply',
        // Round 2 was Bloomberg's final-round format (up to three or four hours,
        // further interviews depending on performance), held over Zoom.
        reached: 'onsite',
        rounds: 2,
        outcome: 'rejected',
        writeup: 'two-rounds-at-bloomberg',
        takeaway:
            'Cleared round 1. Solved round 2 optimally in C++, but most of the hour went to explaining the language rather than the solution.',
    },

    {
        company: 'Dell Technologies',
        role: 'Software Engineer Intern',
        team: 'Office of the CTO, AI Dev',
        type: 'internship',
        when: '2025-03',
        source: 'cold-apply',
        reached: 'offer',
        rounds: 4,
        outcome: 'offer',
        writeup: 'four-rounds-at-dell',
        takeaway:
            'Already had Adobe for the summer. The recruiter held my start-date question until after the final round, and the team moved the dates.',
    },

    {
        company: 'ServiceNow',
        role: 'Software Engineer Intern, 2025',
        team: 'Developer Productivity',
        type: 'internship',
        when: '2024-11',
        source: 'cold-apply',
        reached: 'onsite',
        rounds: 4,
        outcome: 'withdrew',
        writeup: 'four-rounds-at-servicenow',
        takeaway: 'Four rounds, three of them in one afternoon. Results were slow to come back, and I had accepted Adobe by then.',
    },

    {
        company: 'Meta',
        role: 'Production Engineer, University Grad 2026',
        type: 'full-time',
        when: '2026-02',
        source: 'cold-apply',
        reached: 'phone',
        rounds: 2,
        outcome: 'rejected',
        writeup: 'two-rounds-at-meta',
        takeaway:
            'Two screen rounds on systems and coding, rejected within the hour, and the recruiter went quiet after.',
    },

    {
        company: 'Stripe',
        role: 'Software Engineer, New Grad',
        type: 'full-time',
        when: '2025-11',
        source: 'cold-apply',
        reached: 'phone',
        rounds: 2,
        outcome: 'rejected',
        writeup: 'two-rounds-at-stripe',
        takeaway:
            'Passed the four-part assessment, then finished three parts of four in the interview. C++ was the wrong choice for it.',
    },

    // Pending loops live in the QUEUE below, not here.
];

/**
 * QUEUE. One per day: move a block into `interviews` above, fill in every TODO,
 * then commit and push that single row.
 *
 * Nothing here renders. A loop only counts once it is in the array.
 *
 * Fill the TODOs or delete the line. An undated row is fine and prints
 * "unrecorded"; an invented date is not, because /interviews/ computes all of
 * its statistics from these rows, so a guess becomes a published fact.
 *
 * Loops still in progress are left out until they finish.
 *
 * Not queued: Adobe full-time. That offer converted from the internship
 * with no loop of its own, and a row reading `reached: 'offer'` with no rounds
 * behind it would add an offer to a page that counts interview loops. It is
 * recorded on the Adobe internship row instead: one loop, two offers.
 *
 * FULL-TIME
 *
 *
 *
 * // {
 * //     company: 'Mercor',
 * //     role: 'SWE',                 // TODO one loop or two? Split SWE and ML into
 * //     type: 'full-time',           //      separate rows if they were separate loops.
 * //     when: '',                    // TODO YYYY-MM
 * //     source: 'cold-apply',        // TODO
 * //     reached: 'phone',
 * //     rounds: 1,
 * //     outcome: 'rejected',         // TODO rejected | withdrew | no-response
 * // },
 *
 * // {
 * //     company: 'Nebius',
 * //     role: 'ML',                  // TODO same question as Mercor
 * //     type: 'full-time',
 * //     when: '',                    // TODO YYYY-MM
 * //     source: 'cold-apply',        // TODO
 * //     reached: 'phone',
 * //     rounds: 1,
 * //     outcome: 'rejected',         // TODO rejected | withdrew | no-response
 * // },
 *
 * INTERNSHIPS
 *
 * // {
 * //     company: 'Amazon',
 * //     role: 'SDE Intern',
 * //     type: 'internship',
 * //     when: '',                    // TODO YYYY-MM
 * //     source: 'cold-apply',        // TODO
 * //     reached: 'phone',            // TODO was the single round an OA or a phone screen?
 * //     rounds: 1,
 * //     outcome: 'rejected',
 * //     takeaway: 'One round and out. The SDE1 loop came three years later.',
 * // },
 *
 *
 *
 */
