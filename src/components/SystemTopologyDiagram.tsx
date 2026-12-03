export function SystemTopologyDiagram({ dark = false }: { dark?: boolean }) {
  const strokeMain = dark ? '#334B6E' : '#CBD5E1';
  const strokeAccent = '#0B4FD8';
  const strokeRed = '#C81E2B';
  const boxFill = dark ? '#0D1B30' : '#FFFFFF';
  const boxAlt = dark ? '#11223D' : '#F7F8FA';
  const textPrimary = dark ? '#F8FAFC' : '#09111E';
  const textMuted = dark ? '#94A3B8' : '#64748B';

  return (
    <figure className="w-full">
      <svg
        viewBox="0 0 760 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Brainbench Technology Integrated Architecture Diagram: Software and Web Layer connected to Local LAN and Cloud Infrastructure, Solar Power Continuity, Hardware Procurement, and Academy Training"
        className="w-full h-auto"
      >
        {/* Subtle structural backdrop grid lines */}
        <line x1="0" y1="110" x2="760" y2="110" stroke={strokeMain} strokeDasharray="3 4" strokeWidth="1" />
        <line x1="0" y1="220" x2="760" y2="220" stroke={strokeMain} strokeDasharray="3 4" strokeWidth="1" />

        {/* LAYER 1: APPLICATION & SOFTWARE LAYER */}
        <text x="12" y="20" fill={textMuted} fontSize="10" fontFamily="JetBrains Mono, monospace">
          LAYER 01 · SOFTWARE &amp; DIGITAL PLATFORMS
        </text>

        <rect x="12" y="34" width="166" height="58" fill={boxFill} stroke={strokeAccent} strokeWidth="1.25" />
        <text x="26" y="57" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Education Suite
        </text>
        <text x="26" y="75" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          ULTRA CBT · PORTAL PRO · LMS
        </text>

        <rect x="194" y="34" width="166" height="58" fill={boxFill} stroke={strokeAccent} strokeWidth="1.25" />
        <text x="208" y="57" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Health &amp; Hospitality
        </text>
        <text x="208" y="75" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          Hospital MGT · Hotel MGT
        </text>

        <rect x="376" y="34" width="180" height="58" fill={boxFill} stroke={strokeMain} strokeWidth="1.25" />
        <text x="390" y="57" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Verification &amp; Registry
        </text>
        <text x="390" y="75" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          Result &amp; O&apos;Level Verify · Timetable
        </text>

        <rect x="572" y="34" width="176" height="58" fill={boxFill} stroke={strokeMain} strokeWidth="1.25" />
        <text x="586" y="57" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Payroll &amp; Web
        </text>
        <text x="586" y="75" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          Finance · Library · Portals
        </text>

        {/* Vertical Bus Connectors Layer 1 -> Layer 2 */}
        <line x1="95" y1="92" x2="95" y2="144" stroke={strokeAccent} strokeWidth="1.25" />
        <line x1="277" y1="92" x2="277" y2="144" stroke={strokeAccent} strokeWidth="1.25" />
        <line x1="466" y1="92" x2="466" y2="144" stroke={strokeMain} strokeWidth="1.25" />
        <line x1="660" y1="92" x2="660" y2="144" stroke={strokeMain} strokeWidth="1.25" />

        {/* LAYER 2: PHYSICAL NETWORK, HARDWARE & POWER INFRASTRUCTURE */}
        <text x="12" y="132" fill={textMuted} fontSize="10" fontFamily="JetBrains Mono, monospace">
          LAYER 02 · PHYSICAL INFRASTRUCTURE, HARDWARE &amp; POWER CONTINUITY
        </text>

        <rect x="12" y="144" width="236" height="58" fill={boxAlt} stroke={strokeMain} strokeWidth="1.25" />
        <text x="26" y="167" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Structured LAN &amp; Wi-Fi
        </text>
        <text x="26" y="185" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          Cat6 Switching · Campus Server · VLANs
        </text>

        <rect x="264" y="144" width="232" height="58" fill={boxAlt} stroke={strokeRed} strokeWidth="1.25" />
        <text x="278" y="167" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Hybrid Solar &amp; CCTV
        </text>
        <text x="278" y="185" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          Load-Audited Inverters · Security NVR
        </text>

        <rect x="512" y="144" width="236" height="58" fill={boxAlt} stroke={strokeMain} strokeWidth="1.25" />
        <text x="526" y="167" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Tech Procurement
        </text>
        <text x="526" y="185" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          Verified Workstations · Lab Hardware
        </text>

        {/* Vertical Bus Connectors Layer 2 -> Layer 3 */}
        <line x1="190" y1="202" x2="190" y2="254" stroke={strokeMain} strokeWidth="1.25" />
        <line x1="570" y1="202" x2="570" y2="254" stroke={strokeMain} strokeWidth="1.25" />

        {/* LAYER 3: PEOPLE, TRAINING & COMMUNITY ECOSYSTEM */}
        <text x="12" y="242" fill={textMuted} fontSize="10" fontFamily="JetBrains Mono, monospace">
          LAYER 03 · HUMAN CAPACITY &amp; CONTINUOUS SUPPORT
        </text>

        <rect x="12" y="254" width="360" height="58" fill={boxFill} stroke={strokeMain} strokeWidth="1.25" />
        <text x="26" y="277" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Brainbench Academy · Capacity Building
        </text>
        <text x="26" y="295" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          Staff Onboarding · Career Cohorts · World Bank iDEAS Delivery
        </text>

        <rect x="388" y="254" width="360" height="58" fill={boxFill} stroke={strokeMain} strokeWidth="1.25" />
        <text x="402" y="277" fill={textPrimary} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Brainbench Hub &amp; Local Engineering Desk
        </text>
        <text x="402" y="295" fill={textMuted} fontSize="10" fontFamily="DM Sans, sans-serif">
          54 Dalimore Street, Ado-Ekiti · Collaborative Workspace &amp; SLA Support
        </text>
      </svg>
    </figure>
  );
}
