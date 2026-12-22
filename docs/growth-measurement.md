# Organic growth measurement

## Weekly traffic report

Run the report with an authenticated GitHub CLI session:

```powershell
gh auth login
pwsh -NoProfile -File .\scripts\report-github-traffic.ps1
```

To keep a dated local snapshot for comparison:

```powershell
$report = ".\reports\github-traffic-$((Get-Date).ToUniversalTime().ToString('yyyy-MM-dd')).md"
pwsh -NoProfile -File .\scripts\report-github-traffic.ps1 -OutputPath $report
```

The script is read-only. It uses `gh api` and the current CLI authentication;
it stores no token and sends no requests that create engagement. It checks only
the four configured public repositories.

GitHub's repository traffic API supplies a rolling 14-day window. The script
reports its aggregate totals and unique counts, plus a 7-day sum from daily
view/clone counts. Unique counts are per repository and must not be summed as
though they represented distinct people across the portfolio. GitHub repository
traffic is not analytics for the GitHub Pages website; no website analytics or
tracking pixels are installed.

## Weekly KPIs

Take snapshots on the same weekday and compare with the previous report:

1. **Portfolio discovery:** portfolio repository 14-day unique visitors and
   7-day repository views. Initial 30-day target: reach at least 3 unique
   portfolio-repository visitors in a rolling 14-day window.
2. **Project discovery:** report 14-day unique visitors separately for NutriAI
   and SkillUp. Initial 30-day targets: at least 3 for NutriAI and at least 1
   for SkillUp. These are modest targets, not guarantees or prompts to solicit
   artificial visits.
3. **High-intent signals:** record per-repository 14-day unique cloners and
   clone totals. Interpret carefully: GitHub does not identify a visitor's
   intent or separate owner/development activity.
4. **Community growth:** record follower and star count changes, but set no
   quota and never use reciprocal or incentivized engagement.
5. **Professional content:** aim for one or two useful, original LinkedIn
   posts per week, only after Abdallah approves and publishes them. Track each
   post URL, date, and genuine replies manually; do not automate engagement.
6. **Site quality:** keep every deployment green and verify that the canonical
   URL, sitemap, robots file, and social preview remain reachable after changes.

The first snapshot is a baseline, not a causal attribution. Repository traffic
cannot by itself identify recruiter visits, LinkedIn referrals, or search
rankings. Do not claim those outcomes without separate, consented evidence.
