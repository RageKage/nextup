import { defineStore } from "pinia";
import { ref, computed } from "vue";

// 1. Interfaces
export interface RoadmapEvent {
  id: number;
  date: string;
  title: string;
  location: string;
  desc: string;
  tags: string[];
  image: string;
  status: "completed" | "upcoming" | "planned";
}

export interface YearGroup {
  year: number;
  status: "past" | "current" | "future";
  summary: string;
  events: RoadmapEvent[];
}

export const useRoadmapStore = defineStore("roadmap", () => {
  // STATE
  const activeYear = ref<number>(2025);

  // ==========================================
  // SECTION A: REAL FINANCIALS (Pre-Launch)
  // ==========================================

  const fundingData = ref({
    grants: {
      current: 0,
      max: 25000,
    },
    donations: {
      current: 0,
      max: 5000,
    },
  });

  const statsData = ref({
    events: 0,
    attendees: 0,
  });

  // ==========================================
  // SECTION B: COMPUTED LOGIC
  // ==========================================

  const intro = computed(() => {
    const formatMoney = (num: number) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(num);

    const grantsPercent = (fundingData.value.grants.current / fundingData.value.grants.max) * 100;
    const donationsPercent =
      (fundingData.value.donations.current / fundingData.value.donations.max) * 100;

    return {
      story: {
        title: "The Genesis",
        text: "NextUp isn't just an idea anymore—it's a proposal in motion. Born from a frustration with pay-to-play social spaces in 2023, we are currently in the final stages of securing grant funding to launch Minneapolis's first truly free roaming third place.",
      },
      funding: {
        title: "The Fuel",
        text: "We are currently in the application phase for major arts funding. Our goal is to secure a runway that keeps events free for 12 months.",
        breakdown: [
          {
            label: "Grant Application (Pending)",
            amount: formatMoney(fundingData.value.grants.current),
            percent: grantsPercent,
          },
          {
            label: "Community Fund",
            amount: formatMoney(fundingData.value.donations.current),
            percent: donationsPercent,
          },
        ],
      },
      stats: [
        { label: "Status", value: "Reviewing" },
        { label: "Launch Target", value: "2026" },
        { label: "Est. Cost", value: "$0" },
      ],
    };
  });

  // ==========================================
  // SECTION C: REAL TIMELINE DATA
  // ==========================================
  const allHistory = ref<YearGroup[]>([
    {
      year: 2023,
      status: "past",
      summary: "The Inception: Realizing something was missing.",
      events: [
        {
          id: 101,
          date: "2023-11-15",
          title: "The Problem",
          location: "",
          desc: "After moving through the city, I realized every place came with a price tag. The idea for a free, rotating activity hub was born.",
          tags: ["Concept", "Idea"],
          image: "💡",
          status: "completed",
        },
      ],
    },
    {
      year: 2024,
      status: "past",
      summary: "The Blueprint: Defining the mission.",
      events: [
        {
          id: 201,
          date: "2024-06-10",
          title: "Concept Development",
          location: "",
          desc: "Sketching out what NextUp would look like. No apps, no subscriptions, just physical presence.",
          tags: ["Planning", "Design"],
          image: "📝",
          status: "completed",
        },
      ],
    },
    {
      year: 2025,
      status: "current",
      summary: "Research, Grants, and Logistics.",
      events: [
        {
          id: 1,
          date: "2025-02-10",
          title: "Market & Funding Research",
          location: "",
          desc: "Deep dive into the Minnesota non-profit landscape. Identifying which organizations support community-led art projects.",
          tags: ["Research"],
          image: "🔍",
          status: "completed",
        },
        {
          id: 2,
          date: "2025-04-15",
          title: "Discovery: Springboard for the Arts",
          location: "",
          desc: "Identified Springboard as the perfect fiscal sponsor and resource for community organizers.",
          tags: ["Milestone"],
          image: "🚀",
          status: "completed",
        },
        {
          id: 3,
          date: "2025-08-20",
          title: "Budgeting & Proposal",
          location: "",
          desc: "Crunching the numbers. How much does it cost to rent a rink? To buy art supplies? Creating a lean budget for the first 6-months.",
          tags: ["Finance", "Admin"],
          image: "📊",
          status: "completed",
        },
        {
          id: 4,
          date: "2025-12-02",
          title: "Application Submitted",
          location: "",
          desc: "The proposal is in. Now we wait for the committee to review the vision.",
          tags: ["Action"],
          image: "📨",
          status: "completed",
        },
        {
          id: 5,
          date: "2025-12-23",
          title: "Conditional Approval",
          location: "Action Required",
          desc: "Great news! The concept is approved, but they have requested a detailed, itemized budget plan.",
          tags: ["Budgeting", "Next Step"],
          image: "📝",
          status: "planned", // Pulsing green
        },
        // {
        //   id: 6,
        //   date: "2025-12-24", // Today's date roughly
        //   title: "Under Review",
        //   location: "Pending",
        //   desc: "Currently awaiting the decision letter. Preparing digital assets in the meantime.",
        //   tags: ["Current Status"],
        //   image: "⏳",
        //   status: "upcoming", // Pulsing green to show this is where we are
        // },
      ],
    },
    {
      year: 2026,
      status: "future",
      summary: "The Execution: If approved, we launch.",
      events: [
        {
          id: 6,
          date: "2026-02-01",
          title: "Official Funding Decision",
          location: "Email Inbox",
          desc: "The moment of truth. If accepted, we trigger the launch sequence immediately.",
          tags: ["Milestone"],
          image: "🤞",
          status: "planned",
        },
        {
          id: 7,
          date: "2026-03-15",
          title: "First Pilot Event",
          location: "TBD",
          desc: "The first physical proof of concept using the secured budget.",
          tags: ["Launch"],
          image: "🏁",
          status: "planned",
        },
      ],
    },
  ]);

  // ACTIONS
  const setActiveYear = (year: number) => {
    activeYear.value = year;
  };

  // GETTERS
  const currentYearData = computed(() => {
    return allHistory.value.find((y) => y.year === activeYear.value);
  });

  const availableYears = computed(() => {
    return allHistory.value.map((y) => y.year);
  });

  return {
    activeYear,
    intro,
    fundingData,
    statsData,
    allHistory,
    currentYearData,
    availableYears,
    setActiveYear,
  };
});
