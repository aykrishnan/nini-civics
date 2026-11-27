// Answers that USCIS does NOT print in the 128-question PDF; the PDF says to
// "Visit uscis.gov/citizenship/testupdates". Copied verbatim from that page.
//
// UPDATE PROCESS: re-check https://www.uscis.gov/citizenship/testupdates after
// every federal election, inauguration, Speaker vote, or Supreme Court change.
// Update `pageLastUpdated` to the page's own "Last Reviewed/Updated" date and
// `checkedOn` to the day you looked. The app shows both dates to users, so a
// stale entry is visible rather than silently wrong.
export const officials = {
  url: "https://www.uscis.gov/citizenship/find-study-materials-and-resources/check-for-test-updates",
  pageLastUpdated: "2025-09-18",
  checkedOn: "2026-11-25",
  answers: {
    30: ["Mike Johnson", "Johnson", "James Michael Johnson (birth name)"],
    38: ["Donald J. Trump", "Donald Trump", "Trump"],
    39: ["JD Vance", "Vance"],
    57: ["John Roberts", "John G. Roberts, Jr.", "Roberts"],
  } as Record<number, string[]>,
};

// Questions whose answer depends on where the applicant lives. We link to the
// official lookup tools rather than storing names that change.
export const lookups: Record<number, { label: string; url: string }> = {
  23: { label: "senate.gov — Find your senators", url: "https://www.senate.gov/senators/senators-contact.htm" },
  29: { label: "house.gov — Find your representative", url: "https://www.house.gov/representatives/find-your-representative" },
  61: { label: "usa.gov — State governors", url: "https://www.usa.gov/state-governor" },
  62: { label: "usa.gov — State governments", url: "https://www.usa.gov/states-and-territories" },
};
