#!/usr/bin/env bash

echo "🚀 Creating project structure..."

# ------------------------------------------------------------------
# Modules
# ------------------------------------------------------------------

MODULES="
auth
users
athletes
coaches
sports-administrators
academics
sports
competitions
achievements
documents
registration-forms
audit
settings
"

for module in $MODULES
do

    echo "Creating $module..."

    # --------------------------------------------------------------
    # Determine module description
    # --------------------------------------------------------------

    case "$module" in

        auth)
            DESCRIPTION="Authentication, authorization, JWT login, refresh tokens, email verification and password reset."
            ;;

        users)
            DESCRIPTION="User management, roles, sessions and account lifecycle."
            ;;

        athletes)
            DESCRIPTION="Athlete profiles, statistics, sports memberships and captain history."
            ;;

        coaches)
            DESCRIPTION="Coach profiles and coach sport assignments."
            ;;

        sports-administrators)
            DESCRIPTION="Sports administrator management."
            ;;

        academics)
            DESCRIPTION="Faculty and department management."
            ;;

        sports)
            DESCRIPTION="Sports, competition levels and competition categories."
            ;;

        competitions)
            DESCRIPTION="Competition records and review workflow."
            ;;

        achievements)
            DESCRIPTION="Athlete achievements and achievement types."
            ;;

        documents)
            DESCRIPTION="Document uploads, verification and storage."
            ;;

        registration-forms)
            DESCRIPTION="Dynamic registration forms, fields and athlete responses."
            ;;

        audit)
            DESCRIPTION="Audit logging."
            ;;

        settings)
            DESCRIPTION="Application settings and configuration."
            ;;

        *)
            DESCRIPTION="Feature module."
            ;;

    esac

    # --------------------------------------------------------------
    # Create folders
    # --------------------------------------------------------------

    mkdir -p "src/$module"
    mkdir -p "src/$module/controllers"
    mkdir -p "src/$module/services"
    mkdir -p "src/$module/entities"
    mkdir -p "src/$module/dto"
    mkdir -p "src/$module/repositories"
    mkdir -p "src/$module/interfaces"
    mkdir -p "src/$module/types"
    mkdir -p "src/$module/constants"
    mkdir -p "src/$module/guards"
    mkdir -p "src/$module/decorators"

    # --------------------------------------------------------------
    # Module
    # --------------------------------------------------------------

cat > "src/$module/$module.module.ts" <<EOF
import { Module } from '@nestjs/common';

@Module({
    controllers: [],
    providers: [],
    exports: [],
})
export class ModuleNameModule {}
EOF

    # --------------------------------------------------------------
    # Controller
    # --------------------------------------------------------------

cat > "src/$module/controllers/$module.controller.ts" <<EOF
import { Controller } from '@nestjs/common';

@Controller('$module')
export class ${module}Controller {}
EOF

    # --------------------------------------------------------------
    # Service
    # --------------------------------------------------------------

cat > "src/$module/services/$module.service.ts" <<EOF
import { Injectable } from '@nestjs/common';

@Injectable()
export class ${module}Service {}
EOF

    # --------------------------------------------------------------
    # Entity placeholder
    # --------------------------------------------------------------

cat > "src/$module/entities/$module.entity.ts" <<EOF
/**
 * $module Entity
 *
 * Replace this placeholder with the actual TypeORM entities
 * belonging to this module.
 */

export class ${module}Entity {}
EOF

    # --------------------------------------------------------------
    # README
    # --------------------------------------------------------------

cat > "src/$module/README.md" <<EOF
# ${module}

## Purpose

$DESCRIPTION

---

## Responsibilities

- Encapsulate all business logic.
- Expose REST endpoints.
- Manage DTO validation.
- Coordinate repository operations.
- Define TypeORM entities.
- Handle authorization where applicable.

---

## Expected Features

- CRUD operations
- Validation
- Exception handling
- Authentication/Authorization (where required)
- Unit tests
- Integration tests
- Pagination
- Filtering
- Searching
- Sorting
- Audit logging (where applicable)

---

## Folder Structure

\`\`\`
$module
├── constants/
├── controllers/
├── decorators/
├── dto/
├── entities/
├── guards/
├── interfaces/
├── repositories/
├── services/
├── types/
├── README.md
└── $module.module.ts
\`\`\`

EOF

done

echo ""
echo "✅ Project structure generated successfully."



echo "Creating entity files..."

# Common
mkdir -p src/common/entities

cat > src/common/entities/base.entity.ts << 'EOF'
export abstract class BaseEntity {}

export abstract class ImmutableEntity {}

export abstract class TrackedEntity {}
EOF

# Modules and entities
modules=(
"users:user"
"faculties:faculty"
"departments:department"
"sports:sport"
"sports:competition-level"
"sports:competition-category"
"athletes:athlete-profile"
"athletes:athlete-sport"
"athletes:athlete-statistics"
"athletes:captain-history"
"coaches:coach-profile"
"coaches:coach-sport"
"sports-administrators:admin-profile"
"registration-forms:registration-form"
"registration-forms:form-field-type"
"registration-forms:form-field"
"registration-forms:form-response"
"achievements:achievement-type"
"achievements:achievement"
"competitions:competition"
"documents:document-type"
"documents:document"
"auth:user-session"
"auth:email-verification"
"auth:password-reset"
"audit:audit-log"
"settings:settings"
)

for item in "${modules[@]}"
do
    module="${item%%:*}"
    entity="${item##*:}"

    mkdir -p "src/$module/entities"

    className=$(echo "$entity" | awk -F- '{
        for(i=1;i<=NF;i++){
            $i=toupper(substr($i,1,1)) substr($i,2)
        }
        OFS=""
        print $0
    }')

cat > "src/$module/entities/${entity}.entity.ts" << EOF
import { Entity } from 'typeorm';

@Entity('${entity}s')
export class ${className} {

}
EOF

done

echo "✅ All entity files created."