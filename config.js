// config.js (Students edit only this file)
window.SITE_CONFIG = {
  pageTitle: "Oshawa GO Station 3D Visualization | Student Showcase",
  homeUrl: "https://roadwayvr.com",

  hero: {
    profileImage: "assets/img/image1.jpg",

    // NEW: course code tag shown above the course project pill
    courseTag: "SMRTTECH 4SC3",

    // updated tagline text (big pill)
    tagline: "Course Project: Smart Cities and Communities | Mini Project B",

    studentName: "Group 5 — NextGen Transit Solutions",
    program: "Automation Engineering / Engineering",
    university: "McMaster University, Canada",
    email: "naruseo@mcmaster.ca"
  },

  disclaimer: {
    short:
      "Academic smart transportation project. Educational purposes only; not an official analysis or position of any organization.",
    long:
      "This website presents a student academic project developed for SMRTTECH 4SC3. The Oshawa GO Station scene, asset dimensions, train movement and performance results are illustrative and are provided only for educational purposes. They do not represent an official analysis, approved station design, consultation, or position of any organization.",
    videoOverlaySuggestion:
      "Academic Project · Educational Use Only · Not Official City or Agency Work"
  },

  theme: {
    heroBg: "#111111",
    heroText: "#ffffff",
    pageBg: "#f8fafc",
    accent: "#7c3aed"
  },

  dividers: {
    dividerBg: "#f9f9f9",
    dividerText: "#ffffff"
  },

  footer: {
	  footerBg: "#111111",
	  footerText: "#ffffff",
	  footerBorder: "#222222",
	
	  homeLinkText: "RoadwayVR",
	
	  templateCredit:
	    "This academic showcase template was developed by RoadwayVR.",
	
	  templateCreditLinkText:
	    "Learn more at RoadwayVR.com",
	
	  templateCreditUrl:
	    "https://roadwayvr.com"
  },

  intro: {
    projectTitleLabel: "Project Title",
    projectTitle: "Integrated 3D Asset Development and 360° Railway Visualization of Oshawa GO Station (915 Bloor Street West)",
    heroVideo: "assets/video/video.mp4",
    heroVideoPoster: "",
    heroVideoAlt: "Preview of the Oshawa GO Station freight railway visualization",
    videoCaption:
      "Final 360° visualization: 30 seconds · 4096 × 2048 · 30 FPS. Watch on YouTube: https://youtu.be/XcfaiOksfYA"
  },

  caseStudy: {
    title: "Introduction",

    backgroundTitle: "Background",
    backgroundBullets: [
      "The study area is Oshawa GO Station at 915 Bloor Street West, Oshawa, Ontario.",
      "The supplied RailwayVR Unity project included the terrain, railway tracks and MeshPathMover.cs script; the station, train and surrounding assets were developed by Group 5.",
      "The project presents a contemporary 2026 freight concept with a red-and-black diesel-electric locomotive, two charcoal-grey gondola wagons, a modern station and platform, nearby buildings, vegetation and railway-boundary features.",
      "A 3D scene and 360° video help a municipal planning audience understand how the station, train, platform and surrounding objects relate spatially, beyond what plan drawings alone can communicate."
    ],

    problemTitle: "Problem Statement",
    problemBullets: [
      "The supplied terrain and railway tracks did not include a station, train or surrounding context, so a coordinated set of 13 assets had to be developed and prepared for Unity.",
      "Individual assets needed to be assembled at a consistent, believable scale, with the platform beside the track and buildings, furniture, vegetation and fencing clear of the train path.",
      "The locomotive and wagons needed to move together along the supplied track while maintaining alignment, spacing and platform clearance.",
      "The completed scene needed an immersive, shareable output and a documented performance check, while making its assumptions and visual limitations clear."
    ],

    objectivesTitle: "Project Objectives",
    objectivesBullets: [
      "Prepare and document 13 contemporary 3D assets (A01–A13), and make them ready for use in Unity.",
      "Assemble the assets in the supplied Oshawa GO corridor and animate the A01 locomotive with two A02 wagons along the track.",
      "Evaluate rendering performance, produce and verify a 360° video, and communicate what the visualization can and cannot show a planning audience."
    ]
  },

  overview: {
    title: "Project Workflow",
    steps: [
      {
        title: "Step 1: Oshawa GO Study Area and Project Setup",
        text: "Use the supplied RailwayVR terrain and track as the base, retaining their alignment and working within the Oshawa GO study boundary.",
        image: "assets/img/image2.jpg"
      },
      {
        title: "Step 2: 3D Asset Development and Preparation (Blender)",
        text: "Develop the 13 coordinated assets using concept imagery and 3D generation tools, then check scale, orientation, mesh detail and textures before FBX export.",
        image: "assets/img/image3.jpg"
      },
      {
        title: "Step 3: Unity Environment Assembly and Train Movement",
        text: "Import and position the station, platform, buildings and other assets, then move the locomotive and two matching wagons along the supplied track.",
        image: "assets/img/image4.jpg"
      },
      {
        title: "Step 4: Performance Check and 360° Output",
        text: "Compare rendering with shadows enabled and disabled, record the final 360° video, and verify spherical playback after upload.",
        image: "assets/img/image5.jpg"
      }
    ]
  },

  implementation: {
    title: "Project Workflow (Demo Modules)",
    modules: [
      {
        title: "Module 1: Study Area and Supplied Railway Project",
        bullets: [
          { text: "Use the RailwayVR Unity project supplied for the study, including its existing terrain, railway tracks and MeshPathMover.cs script." },
          { text: "Keep the terrain and track alignment unchanged and place all new assets within the Oshawa GO Station study area at 915 Bloor Street West." },
          { text: "Treat the scene as a proposed visualization concept; the supplied terrain and track accuracy were not independently verified." }
        ],
        image: "assets/img/image2.jpg"
      },
      {
        title: "Module 2: 3D Asset Development and Preparation (Blender)",
        bullets: [
          { text: "Develop the coordinated set of 13 assets (A01–A13), using Google Gemini for concept imagery and Meshy.ai to assist with 3D asset generation." },
          { text: "Prepare the FBX models and textures in Blender, checking orientation, origin, scale and applied transforms before export." },
          { text: "Reduce the A01 locomotive mesh from 231,382 to 9,894 triangles (about a 95.7% reduction) to make it more suitable for the real-time scene." }
        ],
        image: "assets/img/image3.jpg"
      },
      {
        title: "Module 3: Unity Environment Assembly and Train Movement",
        bullets: [
          { text: "Import all 13 assets into the supplied Unity project and arrange the station, raised platform, surrounding buildings, vegetation, furniture, fence and warning sign around the track." },
          { text: "Group one A01 locomotive with two A02 gondola wagons and move the consist along the supplied path using MeshPathMover.cs at an illustrative speed setting of 30 m/s." },
          { text: "Inspect wheel-to-rail alignment, wagon spacing, platform clearance and object placement; the train movement uses a fixed path and does not model traction, braking or coupling physics." }
        ],
        image: "assets/img/image4.jpg"
      },
      {
        title: "Module 4: Rendering Optimization and 360° Visualization",
        bullets: [
          { text: "Compare the Unity Game view with shadows enabled and disabled at 4096 × 2048 on an AMD Ryzen 5 2600X, Radeon RX 580 and 16 GB RAM system." },
          { text: "Record the 360° output using Unity Recorder: 4096 × 2048, 30 FPS, 30 seconds, Cube Map Size 2048, stereo off and H.264 MP4 at High quality." },
          { text: "Add 360° metadata, upload the video to YouTube as an unlisted video, and verify that spherical playback works by changing the viewing direction." }
        ],
        image: "assets/img/image5.jpg"
      }
    ]
  },

	results: {
			title: "Results & Optimization Analysis",
			subtitle:
				"One Unity performance trial compared shadows enabled and disabled on an AMD Ryzen 5 2600X and Radeon RX 580 system with 16 GB RAM, using a 4096 × 2048 Game view. The final 30-second 360° video was recorded at 30 FPS.",

			charts: {
				left: {
					title: "Before Optimization — Shadows Enabled",
					src: "assets/img/image6.jpg",
					alt: "Unity Game view Stats before optimization with shadows enabled: 6.3 million Tris and 8.5 FPS"
				},
				right: {
					title: "After Optimization — Shadows Disabled",
					src: "assets/img/image7.jpg",
					alt: "Unity Game view Stats after optimization with shadows disabled: 1.4 million Tris and 75.4 FPS"
				}
			},

			discussionTitle: "Discussion",
			discussionBullets: [
				"With shadows enabled, Unity Stats showed 6.3 million Tris and a displayed frame rate of 8.5 FPS.",
				"With shadows disabled, Stats showed 1.4 million Tris and 75.4 FPS: a 77.8% reduction in Tris and an approximately 8.9-fold increase in displayed frame rate.",
				"The comparison used the same computer, Game view resolution and camera view, with similar train positions; turning shadows off was the only setting changed.",
				"The performance gain came with a visual trade-off: removing shadows reduced depth cues that help anchor the train, platform and buildings to the ground.",
				"The shadow-disabled setting was selected for the final scene because it made real-time inspection more practical. These results apply only to this scene, computer and single trial.",
				"The final output is a 30-second, 4096 × 2048, 30 FPS 360° video. Spherical playback was verified after the video was uploaded to YouTube: https://youtu.be/XcfaiOksfYA."
			]
		},

  team: {
    title: "Team & Acknowledgments",
    subtitle:
      "Group 5 — NextGen Transit Solutions. Member contributions are listed from the report appendix; the project was completed for SMRTTECH 4SC3 at McMaster University.",

    members: [
      { name: "Viroz D'Souza", role: "Assets A01–A04; asset development and integration; scene arrangement and scaling; Abstract, Introduction and Literature Review." },
      { name: "Rumi Alkhani", role: "Assets A05–A07; terrain and track setup; integration and placement of A05–A07; Methodology." },
      { name: "Samuel Rosales", role: "Assets A11–A13; train movement setup and configuration; coordination of train animation; Results and Analysis." },
      { name: "Oliver Naurse", role: "Assets A08–A10; lighting adjustments; final 360° video recording and export; Conclusions and Recommendations." }
    ],

    acknowledgments: [
      "Project team: Group 5 — NextGen Transit Solutions",
      "Institution: School of Engineering Practice and Technology, McMaster University",
      "Course: SMRTTECH 4SC3 — Smart Cities and Communities (Mini Project B)",
      "Tools: Google Gemini, Meshy.ai, Blender, Unity 6000.3.13f1 and Unity Recorder; supplied RailwayVR terrain, tracks and MeshPathMover.cs script",
      "AI-use disclosure: Gemini supported concept imagery, Meshy.ai supported 3D asset generation, and Claude assisted with report structure and research. The group reviewed and integrated the final assets and is responsible for the reported implementation and results.",
      "Final 360° visualization: https://youtu.be/XcfaiOksfYA"
    ],

    repoLabel: "Project Repository",
    repoUrl: "https://github.com/USERNAME/REPO"
  }
};
