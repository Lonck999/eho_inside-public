import {
  createRouter,
  createWebHistory,
  createWebHashHistory,
} from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/Layout",
      name: "Layout",
      component: () => import("@/views/Layout.vue"),
      children: [
        {
          path: "/:id?",
          name: "Index",
          component: () => import("@/views/Index.vue"),
        },
        {
          path: "/SiteMap",
          name: "SiteMap",
          component: () => import("@/views/SiteMap.vue"),
        },
        {
          path: "/About",
          name: "About",
          component: () => import("@/views/About.vue"),
        },
        {
          path: "/Showcase",
          name: "Showcase",
          component: () => import("@/views/Showcase.vue"),
        },
        {
          path: "/ProductDisplay/:id",
          name: "ProductDisplay",
          component: () => import("@/views/ProductDisplay.vue"),
        },
        {
          path: "/Contact",
          name: "Contact",
          component: () => import("@/views/Contact.vue"),
        },
        {
          path: "/Teams",
          name: "Teams",
          component: () => import("@/views/Teams.vue"),
        },
        {
          path: "/DistributorLocations",
          name: "DistributorLocations",
          component: () => import("@/views/DistributorLocations.vue"),
        },
        {
          path: "/DistributorRecruitment",
          name: "DistributorRecruitment",
          component: () => import("@/views/DistributorRecruitment.vue"),
        },
        {
          path: "/DistributorRecruitment",
          name: "DistributorRecruitment",
          component: () => import("@/views/DistributorRecruitment.vue"),
        },
        {
          path: "/AudioVideoSection",
          name: "AudioVideoSection",
          component: () => import("@/views/AudioVideoSection.vue"),
        },
      ],
    },
  ],
  scrollBehavior(to, from) {
    if (to.fullPath === from.fullPath) {
      return;
    } else {
      return {
        top: 0,
      };
    }
  },
});

export default router;
