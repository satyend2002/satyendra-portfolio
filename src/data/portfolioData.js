export const portfolioData = {
    personal: {
        name: "Satyendra Dwivedi",
        role: "Python Backend Developer",
        description:
            "Passionate Python Backend Developer with hands-on experience in Flask, Django, REST APIs, SQLAlchemy, MySQL, and Git. I enjoy building scalable backend applications and continuously learning modern technologies.",

        profileImage: "/profile.png",
    
        resume: "/Satyendra_Dwivedi_Resume(2).pdf",

        email: "satyend2002@gmail.com",

        location: "AECS Layout, Brookefield, Bengaluru",
        contactLocation: "Bengaluru, India",
    },

    social: {
        linkedin: "https://www.linkedin.com/in/satyendra-dwivedi",
        github: "https://github.com/satyend2002",
    },

    stats: {
        projects: "10+",
        experience: "1+",
        problems: "100+",
    },

    skills: [
        { name: "Python", level: 90 },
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
      description:
        "Context-aware AI chatbot built at Cognizant using LangChain and the OpenAI API, with prompt engineering and chat memory for multi-turn conversations. Implements a RAG pipeline (document chunking, embeddings, retrieval) to improve answer accuracy and reduce hallucinations, and uses LangGraph multi-agent workflows to route queries across document Q&A, general, and fallback agents. Exposed through JWT-secured Django REST APIs, tested with Pytest, and containerized with Docker.",
      tech: [
        "Python",
        "LangChain",
        "LangGraph",
        "OpenAI API",
        "RAG",
        "Django REST Framework",
        "JWT",
        "Pytest",
        "Docker",
      ],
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
  demo: "https://shopzone-frontend-e0k2.onrender.com/?utm_source=chatgpt.com",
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
