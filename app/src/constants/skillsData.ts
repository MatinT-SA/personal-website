type Translator = (key: string) => string;

export const getSkillsData = (t: Translator) => {
    const skillKeysLeft = [
        "typescript",
        "react",
        "tailwind",
        "api",
        "github",
        "seo",
        "mern",
        "wordpress",
    ];

    const skillKeysRight = [
        "javascript",
        "html",
        "nextjs",
        "stateManagement",
        "responsiveness",
        "supabase",
        "threejs",
        "database",
    ];

    const skillsLeft = skillKeysLeft.map((key) => t(key));
    const skillsRight = skillKeysRight.map((key) => t(key));

    const circleData = [
        { name: "Frontend", value: 7, color: "#3b82f6" },
        { name: "Backend", value: 2, color: "#22c55e" },
        { name: "Databases", value: 2, color: "#facc15" },
        { name: "Other", value: 6, color: "#a855f7" },
    ];

    const skillCategoryMap = {
        tailwind: "Other",
        stateManagement: "Other",
        database: "Databases",
        wordpress: "Other",
        github: "Other",
        seo: "Other",
        api: "Backend",
        mern: "Backend",
        javascript: "Frontend",
        html: "Frontend",
        react: "Frontend",
        nextjs: "Frontend",
        threejs: "Frontend",
        supabase: "Databases",
        responsiveness: "Frontend",
        typescript: "Frontend",
    };

    return {
        skillsLeft,
        skillsRight,
        circleData,
        skillCategoryMap,
        skillKeysLeft,
        skillKeysRight,
    };
};

export type SkillCircleData = ReturnType<
    typeof getSkillsData
>["circleData"][number];
