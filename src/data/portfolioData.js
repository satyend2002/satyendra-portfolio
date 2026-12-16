export const portfolioData = {
    personal: {
    name: "Satyendra Dwivedi",
    role: "Python Backend Developer",
    description:
        "Python Backend Developer with 1+ years of experience building secure, scalable REST APIs using FastAPI, Flask, and Django REST Framework. I specialize in JWT authentication, role-based access control, and database design with MySQL and PostgreSQL, and I build AI-powered applications with LangChain, LangGraph, and RAG.",

    profileImage: "/profile.png",

        resume: "/resume.pdf",

        email: "satyend2002@gmail.com",

        location: "AECS Layout, Brookefield, Bengaluru",
        contactLocation: "Bengaluru, India",
    },

    social: {
        linkedin: "https://www.linkedin.com/in/satyendra-dwivedi",
        github: "https://github.com/satyend2002",
    },

    stats: {
        projects: "3",
        experience: "1+",
        problems: "100+",
    },

    skills: [
        { name: "Python", level: 90 },
        { name: "FastAPI", level: 75 },
        { name: "Flask", level: 85 },
        { name: "Django", level: 80 },
        { name: "REST APIs", level: 90 },
        { name: "SQLAlchemy", level: 80 },
        { name: "MySQL", level: 85 },
        { name: "Git & GitHub", level: 85 },
        { name: "HTML/CSS", level: 80 },
        { name: "JavaScript", level: 70 },
        { name: "React", level: 70 },
    ],

    projects: [
        {
    title: "AI-Powered Chatbot – RAG & Multi-Agent Assistant",
    note: "Personal project · RAG & LangGraph multi-agent API",
    description:
        "Context-aware AI chatbot using LangChain and the OpenAI API, with prompt engineering and chat memory for multi-turn conversations. Implements a RAG pipeline (document chunking, embeddings, retrieval) to improve answer accuracy and reduce hallucinations, and uses LangGraph multi-agent workflows to route queries across document Q&A, general, and fallback agents. Exposed through FastAPI REST APIs secured with JWT (access and refresh tokens) and role-based access control, tested with Pytest, and containerized with Docker.",
    tech: [
        "Python",
        "FastAPI",
        "LangChain",
        "LangGraph",
        "OpenAI API",
        "RAG",
        "FAISS",
        "JWT",
        "Pytest",
        "Docker",
    ],
    github: "https://github.com/satyend2002/fastapi-rag-chatbot",
},
        {
            title: "AI-Powered Chatbot – RAG & Multi-Agent Assistant",
            note: "Professional project · Cognizant",
            description:
                "Context-aware AI chatbot using LangChain and the OpenAI API, with prompt engineering and chat memory for multi-turn conversations. Implements a RAG pipeline (document chunking, embeddings, retrieval) to improve answer accuracy and reduce hallucinations, and uses LangGraph multi-agent workflows to route queries across document Q&A, general, and fallback agents. Exposed through FastAPI REST APIs secured with JWT (access and refresh tokens) and role-based access control, tested with Pytest, and containerized with Docker.",
            tech: [
                "Python",
                "FastAPI",
                "LangChain",
                "LangGraph",
                "OpenAI API",
                "RAG",
                "FAISS",
                "JWT",
                "Pytest",
                "Docker",
            ],
            // github: "https://github.com/satyend2002/<your-chatbot-repo>",
        },
        {
            title: "ShopZone – Full Stack E-Commerce Application",
            description:
                "Role-based e-commerce platform with separate customer, vendor, and admin experiences. Features JWT authentication with RBAC, vendor product and inventory management with sales stats, order tracking, and a concurrency-safe checkout built with transaction.atomic() and select_for_update().",
            tech: [
                "React.js",
                "Django REST Framework",
                "Axios",
                "JWT",
                "RBAC",
                "PostgreSQL",
                "Render",
            ],
            github: "https://github.com/satyend2002/ShopZone",
            demo: "https://shopzone-frontend-e0k2.onrender.com/",
        },
        {
            title: "Healthcare Management System – Backend REST API",
            description:
                "Backend REST API that digitizes hospital operations, managing patients, doctors, departments, appointments, prescriptions, medicines, and medical records. Features JWT authentication with access and refresh tokens, role-based access control for Admin, Doctor, Receptionist, and User roles, and pagination, search, filtering, and sorting. Built on a layered architecture (Models → Schemas → Repositories → Services → Resources → Blueprints) and documented with Swagger/OpenAPI.",
            tech: [
                "Python",
                "Flask",
                "Flask-RESTful",
                "MySQL",
                "SQLAlchemy",
                "Marshmallow",
                "JWT",
                "Pytest",
                "Swagger",
                "Docker",
            ],
            github: "https://github.com/satyend2002/healthcare_management_api",
        },
    ],
};
