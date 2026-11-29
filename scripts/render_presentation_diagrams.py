import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

# Ensure figures output directory exists
figures_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'doc', 'figures')
os.makedirs(figures_dir, exist_ok=True)

plt.rcParams['font.sans-serif'] = 'Segoe UI, Arial, DejaVu Sans'
plt.rcParams['font.family'] = 'sans-serif'

def draw_shadowed_box(ax, x, y, w, h, box_color, border_color, radius=0.03, alpha=1.0):
    """Draws a card with a subtle drop shadow to mimic PowerPoint/Visio shape."""
    # Shadow
    shadow = patches.FancyBboxPatch(
        (x + 0.008, y - 0.008), w, h,
        boxstyle=f"round,pad=0,rounding_size={radius}",
        facecolor="#CBD5E1", edgecolor="none", alpha=0.45, zorder=1
    )
    ax.add_patch(shadow)
    # Main Box
    box = patches.FancyBboxPatch(
        (x, y), w, h,
        boxstyle=f"round,pad=0,rounding_size={radius}",
        facecolor=box_color, edgecolor=border_color, linewidth=1.5, alpha=alpha, zorder=2
    )
    ax.add_patch(box)
    return box

# ==============================================================================
# DIAGRAM 1: High-Level System Architecture (PowerPoint / Visio Presentation Style)
# ==============================================================================
def create_architecture_diagram():
    fig, ax = plt.subplots(figsize=(11, 7.5), dpi=300)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis('off')
    fig.patch.set_facecolor('#F8FAFC')

    # Title Banner (PowerPoint Slide Header)
    ax.text(0.5, 0.96, "SkillConnect — Distributed Microservices Architecture", 
            ha='center', va='center', fontsize=16, fontweight='bold', color='#0F172A')
    ax.text(0.5, 0.925, "Client Presentation Tier • Business Microservices Tier • Relational Persistence Tier", 
            ha='center', va='center', fontsize=10, color='#64748B')

    # 1. Presentation Tier (Top)
    draw_shadowed_box(ax, 0.08, 0.75, 0.84, 0.13, "#FFFFFF", "#4F46E5", radius=0.02)
    # Header bar
    ax.add_patch(patches.Rectangle((0.08, 0.84), 0.84, 0.04, facecolor="#4F46E5", zorder=3))
    ax.text(0.5, 0.86, "PRESENTATION TIER — REACT 18 SINGLE PAGE APPLICATION (Port 5173 / 3000)", 
            ha='center', va='center', fontsize=10.5, fontweight='bold', color='#FFFFFF', zorder=4)
    ax.text(0.5, 0.795, "React 18  •  Vite  •  Tailwind CSS  •  React Router DOM  •  Axios JWT Interceptors  •  Lucide Icons", 
            ha='center', va='center', fontsize=9.5, fontweight='semibold', color='#334155', zorder=4)

    # 2. Business Services Tier (Middle)
    # Container boundary
    ax.add_patch(patches.FancyBboxPatch(
        (0.05, 0.28), 0.90, 0.41,
        boxstyle="round,pad=0,rounding_size=0.02",
        facecolor="#F1F5F9", edgecolor="#CBD5E1", linewidth=1.2, linestyle="--", zorder=1
    ))
    ax.text(0.07, 0.67, "BUSINESS SERVICES TIER (SPRING BOOT 3.x MICROSERVICES)", 
            fontsize=9.5, fontweight='bold', color='#475569', zorder=2)

    # Service 1: Auth Service (Left)
    draw_shadowed_box(ax, 0.08, 0.32, 0.25, 0.32, "#FFFFFF", "#6366F1", radius=0.02)
    ax.add_patch(patches.Rectangle((0.08, 0.58), 0.25, 0.06, facecolor="#EEF2FF", zorder=3))
    ax.text(0.205, 0.61, "Auth Service\n(Port 8083)", ha='center', va='center', 
            fontsize=10, fontweight='bold', color='#3730A3', zorder=4)
    auth_features = "• User Registration\n• Stateless JWT Tokens\n• BCrypt Encryption\n• Role Authorization\n• Current User (/me)"
    ax.text(0.10, 0.44, auth_features, ha='left', va='center', fontsize=8.5, color='#475569', zorder=4, linespacing=1.4)

    # Service 2: Course Service (Middle)
    draw_shadowed_box(ax, 0.375, 0.32, 0.25, 0.32, "#FFFFFF", "#0EA5E9", radius=0.02)
    ax.add_patch(patches.Rectangle((0.375, 0.58), 0.25, 0.06, facecolor="#F0F9FF", zorder=3))
    ax.text(0.50, 0.61, "Course Service\n(Port 8081)", ha='center', va='center', 
            fontsize=10, fontweight='bold', color='#0369A1', zorder=4)
    course_features = "• Course Catalog CRUD\n• Title Keyword Search\n• Category Filtering\n• Details by Course ID\n• Exists Verification"
    ax.text(0.395, 0.44, course_features, ha='left', va='center', fontsize=8.5, color='#475569', zorder=4, linespacing=1.4)

    # Service 3: Enrollment Service (Right)
    draw_shadowed_box(ax, 0.67, 0.32, 0.25, 0.32, "#FFFFFF", "#10B981", radius=0.02)
    ax.add_patch(patches.Rectangle((0.67, 0.58), 0.25, 0.06, facecolor="#ECFDF5", zorder=3))
    ax.text(0.795, 0.61, "Enrollment Service\n(Port 8082)", ha='center', va='center', 
            fontsize=10, fontweight='bold', color='#065F46', zorder=4)
    enroll_features = "• Student Enrollment\n• Duplicate Guard\n• OpenFeign Client\n• My Enrollments List\n• Status Management"
    ax.text(0.69, 0.44, enroll_features, ha='left', va='center', fontsize=8.5, color='#475569', zorder=4, linespacing=1.4)

    # OpenFeign Arrow between Enrollment Service and Course Service
    ax.annotate(
        "", xy=(0.625, 0.48), xytext=(0.67, 0.48),
        arrowprops=dict(arrowstyle="->", color="#D97706", lw=2, mutation_scale=15),
        zorder=5
    )
    ax.text(0.647, 0.51, "OpenFeign\nCheck", ha='center', va='center', fontsize=7.5, fontweight='bold', color='#B45309', zorder=6)

    # 3. Persistence Tier (Bottom)
    draw_shadowed_box(ax, 0.08, 0.06, 0.84, 0.14, "#FFFFFF", "#64748B", radius=0.02)
    ax.add_patch(patches.Rectangle((0.08, 0.15), 0.84, 0.05, facecolor="#F1F5F9", zorder=3))
    ax.text(0.5, 0.175, "RELATIONAL PERSISTENCE TIER — SPRING DATA JPA / HIBERNATE", 
            ha='center', va='center', fontsize=10, fontweight='bold', color='#334155', zorder=4)
    ax.text(0.205, 0.105, "Table: users\n(Credentials & Roles)", ha='center', va='center', fontsize=9, fontweight='semibold', color='#475569', zorder=4)
    ax.text(0.50, 0.105, "Table: courses\n(Catalog & Metadata)", ha='center', va='center', fontsize=9, fontweight='semibold', color='#475569', zorder=4)
    ax.text(0.795, 0.105, "Table: enrollments\n(Subscriptions & Dates)", ha='center', va='center', fontsize=9, fontweight='semibold', color='#475569', zorder=4)

    # Connecting Arrows: Presentation -> Microservices
    ax.annotate("", xy=(0.205, 0.64), xytext=(0.205, 0.75), arrowprops=dict(arrowstyle="<->", color="#4F46E5", lw=1.5), zorder=5)
    ax.text(0.205, 0.70, "/api/auth/*", ha='center', va='center', fontsize=8, backgroundcolor="#FFFFFF", color='#4F46E5', zorder=6)

    ax.annotate("", xy=(0.50, 0.64), xytext=(0.50, 0.75), arrowprops=dict(arrowstyle="<->", color="#0EA5E9", lw=1.5), zorder=5)
    ax.text(0.50, 0.70, "/api/courses/*", ha='center', va='center', fontsize=8, backgroundcolor="#FFFFFF", color='#0369A1', zorder=6)

    ax.annotate("", xy=(0.795, 0.64), xytext=(0.795, 0.75), arrowprops=dict(arrowstyle="<->", color="#10B981", lw=1.5), zorder=5)
    ax.text(0.795, 0.70, "/api/enrollments/*", ha='center', va='center', fontsize=8, backgroundcolor="#FFFFFF", color='#065F46', zorder=6)

    # Connecting Arrows: Microservices -> Persistence
    ax.annotate("", xy=(0.205, 0.20), xytext=(0.205, 0.32), arrowprops=dict(arrowstyle="<->", color="#64748B", lw=1.5), zorder=5)
    ax.annotate("", xy=(0.50, 0.20), xytext=(0.50, 0.32), arrowprops=dict(arrowstyle="<->", color="#64748B", lw=1.5), zorder=5)
    ax.annotate("", xy=(0.795, 0.20), xytext=(0.795, 0.32), arrowprops=dict(arrowstyle="<->", color="#64748B", lw=1.5), zorder=5)

    out_file = os.path.join(figures_dir, 'fig3_1_architecture.png')
    plt.tight_layout()
    plt.savefig(out_file, bbox_inches='tight', facecolor=fig.get_facecolor(), dpi=300)
    plt.close()
    print(f"Saved: {out_file}")

# ==============================================================================
# DIAGRAM 2: Entity Relationship Diagram (PowerPoint Style)
# ==============================================================================
def create_er_diagram():
    fig, ax = plt.subplots(figsize=(12, 7.5), dpi=300)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis('off')
    fig.patch.set_facecolor('#F8FAFC')

    ax.text(0.5, 0.95, "SkillConnect — Relational Entity-Relationship (ER) Model", 
            ha='center', va='center', fontsize=16, fontweight='bold', color='#0F172A')

    # Table 1: USERS (Top Left)
    draw_shadowed_box(ax, 0.05, 0.44, 0.41, 0.44, "#FFFFFF", "#6366F1", radius=0.02)
    ax.add_patch(patches.Rectangle((0.05, 0.81), 0.41, 0.07, facecolor="#4F46E5", zorder=3))
    ax.text(0.255, 0.845, "USERS (Table)", ha='center', va='center', fontsize=12, fontweight='bold', color='#FFFFFF', zorder=4)
    
    users_cols = (
        "PK   id          BIGINT (Auto Increment)\n"
        "     name        VARCHAR(100)\n"
        "UK   email       VARCHAR(150) [Indexed]\n"
        "     password    VARCHAR(255) [BCrypt]\n"
        "     role        VARCHAR(20)  [STUDENT/ADMIN]\n"
        "     created_at  TIMESTAMP"
    )
    ax.text(0.075, 0.77, users_cols, ha='left', va='top', fontsize=9.5, fontfamily='Consolas', color='#334155', zorder=4, linespacing=1.6)

    # Table 2: COURSES (Top Right)
    draw_shadowed_box(ax, 0.54, 0.38, 0.41, 0.50, "#FFFFFF", "#0EA5E9", radius=0.02)
    ax.add_patch(patches.Rectangle((0.54, 0.81), 0.41, 0.07, facecolor="#0284C7", zorder=3))
    ax.text(0.745, 0.845, "COURSES (Table)", ha='center', va='center', fontsize=12, fontweight='bold', color='#FFFFFF', zorder=4)
    
    courses_cols = (
        "PK   id          BIGINT (Auto Increment)\n"
        "     title       VARCHAR(150) [Indexed]\n"
        "     category    VARCHAR(80)  [Indexed]\n"
        "     description TEXT\n"
        "     duration    VARCHAR(50)\n"
        "     trainer     VARCHAR(100)\n"
        "     fee         DECIMAL(10,2)\n"
        "     created_at  TIMESTAMP\n"
        "     updated_at  TIMESTAMP"
    )
    ax.text(0.565, 0.77, courses_cols, ha='left', va='top', fontsize=9.5, fontfamily='Consolas', color='#334155', zorder=4, linespacing=1.45)

    # Table 3: ENROLLMENTS (Bottom Center)
    draw_shadowed_box(ax, 0.25, 0.04, 0.50, 0.30, "#FFFFFF", "#10B981", radius=0.02)
    ax.add_patch(patches.Rectangle((0.25, 0.27), 0.50, 0.07, facecolor="#059669", zorder=3))
    ax.text(0.50, 0.305, "ENROLLMENTS (Table)", ha='center', va='center', fontsize=12, fontweight='bold', color='#FFFFFF', zorder=4)
    
    enroll_cols = (
        "PK   id                 BIGINT (Auto Increment)\n"
        "FK   student_id         BIGINT -> USERS.id\n"
        "FK   course_id          BIGINT -> COURSES.id\n"
        "     enrollment_date    TIMESTAMP\n"
        "     status             VARCHAR(30) [ENROLLED,...]\n"
        "UK   uq_student_course  (student_id, course_id)"
    )
    ax.text(0.275, 0.245, enroll_cols, ha='left', va='top', fontsize=9.5, fontfamily='Consolas', color='#334155', zorder=4, linespacing=1.45)

    # Relationship connectors
    ax.annotate(
        "", xy=(0.35, 0.34), xytext=(0.20, 0.44),
        arrowprops=dict(arrowstyle="-|>", color="#4F46E5", lw=2, mutation_scale=15),
        zorder=5
    )
    ax.text(0.24, 0.39, "registers for (1 : N)", fontsize=9, fontweight='bold', color='#4338CA', 
            backgroundcolor='#F8FAFC', zorder=6)

    ax.annotate(
        "", xy=(0.65, 0.34), xytext=(0.78, 0.38),
        arrowprops=dict(arrowstyle="-|>", color="#0284C7", lw=2, mutation_scale=15),
        zorder=5
    )
    ax.text(0.74, 0.37, "has subscriptions (1 : N)", fontsize=9, fontweight='bold', color='#0369A1', 
            backgroundcolor='#F8FAFC', zorder=6)

    out_file = os.path.join(figures_dir, 'fig3_3_er_diagram.png')
    plt.tight_layout()
    plt.savefig(out_file, bbox_inches='tight', facecolor=fig.get_facecolor(), dpi=300)
    plt.close()
    print(f"Saved: {out_file}")

# ==============================================================================
# DIAGRAM 3: Inter-Service Communication Sequence Flow
# ==============================================================================
def create_sequence_diagram():
    fig, ax = plt.subplots(figsize=(10.5, 6.5), dpi=300)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis('off')
    fig.patch.set_facecolor('#F8FAFC')

    ax.text(0.5, 0.96, "Inter-Service Communication Sequence via Spring Cloud OpenFeign", 
            ha='center', va='center', fontsize=15, fontweight='bold', color='#0F172A')

    # Lifeline Actors (PowerPoint card style)
    lifelines = [
        ("Student Client\n(React 18)", 0.12, "#4F46E5"),
        ("Enrollment Service\n(Port 8082)", 0.40, "#10B981"),
        ("Course Service\n(Port 8081)", 0.68, "#0284C7"),
        ("Relational DB\n(MySQL / H2)", 0.90, "#64748B")
    ]

    for title, x, color in lifelines:
        draw_shadowed_box(ax, x - 0.08, 0.83, 0.16, 0.08, "#FFFFFF", color, radius=0.015)
        ax.text(x, 0.87, title, ha='center', va='center', fontsize=9, fontweight='bold', color='#1E293B', zorder=4)
        # Vertical dashed lifeline
        ax.plot([x, x], [0.10, 0.83], color=color, linestyle="--", linewidth=1.2, alpha=0.6, zorder=2)

    # Sequence step arrows
    steps = [
        (0.77, 0.12, 0.40, "1. POST /api/enrollments {studentId: 2, courseId: 1}", "#4F46E5", True),
        (0.68, 0.40, 0.90, "2. Check duplicate (SELECT count(*) ...)", "#10B981", True),
        (0.60, 0.90, 0.40, "3. Return count = 0 (Eligible)", "#10B981", False),
        (0.50, 0.40, 0.68, "4. OpenFeign: GET /api/courses/1", "#D97706", True),
        (0.42, 0.68, 0.90, "5. SELECT * FROM courses WHERE id=1", "#0284C7", True),
        (0.34, 0.90, 0.68, "6. Return Course Entity Record", "#0284C7", False),
        (0.26, 0.68, 0.40, "7. Return CourseDto {title, fee, ...}", "#D97706", False),
        (0.18, 0.40, 0.90, "8. INSERT INTO enrollments (status: 'ENROLLED')", "#10B981", True),
        (0.12, 0.40, 0.12, "9. 201 Created (Enriched EnrollmentResponseDto)", "#059669", False)
    ]

    for y, x1, x2, label, color, is_call in steps:
        linestyle = "-" if is_call else "--"
        ax.annotate(
            "", xy=(x2, y), xytext=(x1, y),
            arrowprops=dict(arrowstyle="->", color=color, lw=1.5, linestyle=linestyle),
            zorder=5
        )
        mid_x = (x1 + x2) / 2
        ax.text(mid_x, y + 0.02, label, ha='center', va='bottom', fontsize=8, fontweight='semibold', 
                color='#1E293B', backgroundcolor='#F8FAFC', zorder=6)

    out_file = os.path.join(figures_dir, 'fig3_2_inter_service_flow.png')
    plt.tight_layout()
    plt.savefig(out_file, bbox_inches='tight', facecolor=fig.get_facecolor(), dpi=300)
    plt.close()
    print(f"Saved: {out_file}")

# ==============================================================================
# DIAGRAM 4: Stateless JWT Security Flow
# ==============================================================================
def create_jwt_diagram():
    fig, ax = plt.subplots(figsize=(10.5, 5.5), dpi=300)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis('off')
    fig.patch.set_facecolor('#F8FAFC')

    ax.text(0.5, 0.95, "Stateless JWT Authentication & Role-Based Access Control (RBAC)", 
            ha='center', va='center', fontsize=15, fontweight='bold', color='#0F172A')

    # Flow Cards
    cards = [
        (0.05, 0.42, 0.15, 0.22, "1. Incoming Request\n\nHTTP Header:\nAuthorization:\nBearer <token>", "#FFFFFF", "#4F46E5"),
        (0.24, 0.42, 0.16, 0.22, "2. JwtAuthFilter\n\nExtracts token &\nvalidates signature\n(HMAC-SHA256)", "#FFFFFF", "#6366F1"),
        (0.44, 0.42, 0.16, 0.22, "3. Claims Extraction\n\nExtracts subject,\nuserId, name, and\nrole (STUDENT/ADMIN)", "#FFFFFF", "#0EA5E9"),
        (0.64, 0.42, 0.16, 0.22, "4. SecurityContext\n\nSets Authentication\ntoken in Spring\nSecurityContext", "#FFFFFF", "#10B981"),
        (0.84, 0.42, 0.13, 0.22, "5. Controller\n\nExecutes target\nREST endpoint\nbusiness logic", "#FFFFFF", "#059669")
    ]

    for x, y, w, h, text, bg, border in cards:
        draw_shadowed_box(ax, x, y, w, h, bg, border, radius=0.015)
        ax.text(x + w/2, y + h/2, text, ha='center', va='center', fontsize=8.5, fontweight='semibold', color='#1E293B', zorder=4)

    # Connector arrows
    for i in range(len(cards) - 1):
        x1 = cards[i][0] + cards[i][2]
        x2 = cards[i+1][0]
        y = cards[i][1] + cards[i][3]/2
        ax.annotate("", xy=(x2, y), xytext=(x1, y), arrowprops=dict(arrowstyle="->", color="#4F46E5", lw=2), zorder=5)

    # Rejection branch (Bottom)
    draw_shadowed_box(ax, 0.24, 0.10, 0.16, 0.16, "#FFF1F2", "#E11D48", radius=0.015)
    ax.text(0.32, 0.18, "401 Unauthorized\n(Invalid or Expired)", ha='center', va='center', fontsize=8.5, fontweight='bold', color='#BE123C', zorder=4)

    ax.annotate(
        "Invalid Sig", xy=(0.32, 0.26), xytext=(0.32, 0.42),
        arrowprops=dict(arrowstyle="->", color="#E11D48", lw=1.5, linestyle="--"),
        fontsize=7.5, color='#BE123C', zorder=5
    )

    out_file = os.path.join(figures_dir, 'fig3_4_jwt_security_flow.png')
    plt.tight_layout()
    plt.savefig(out_file, bbox_inches='tight', facecolor=fig.get_facecolor(), dpi=300)
    plt.close()
    print(f"Saved: {out_file}")

if __name__ == '__main__':
    print("Generating presentation diagrams...")
    create_architecture_diagram()
    create_er_diagram()
    create_sequence_diagram()
    create_jwt_diagram()
    print("All diagrams generated successfully!")
