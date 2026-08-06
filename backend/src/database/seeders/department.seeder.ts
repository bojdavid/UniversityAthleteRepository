import { DataSource } from 'typeorm';
import { Faculty } from '../../faculties/entities/faculty.entity';
import { Department } from '../../departments/entities/department.entity';

export const seedDepartments = async (dataSource: DataSource): Promise<void> => {
    const facultyRepository = dataSource.getRepository(Faculty);
    const departmentRepository = dataSource.getRepository(Department);

    const departmentsByFacultyCode: Record<string, { name: string; code: string; description: string }[]> = {
        AGR: [
            { name: 'Agricultural Economics', code: 'AGEC', description: 'Department of Agricultural Economics' },
            { name: 'Agronomy', code: 'AGRO', description: 'Department of Agronomy' },
            { name: 'Animal Science', code: 'ANS', description: 'Department of Animal Science' },
            { name: 'Crop Protection and Environmental Biology', code: 'CPEB', description: 'Department of Crop Protection and Environmental Biology' },
            { name: 'Forest Resources Management', code: 'AGRFRM', description: 'Department of Forest Resources Management' },
            { name: 'Food Technology', code: 'AGFT', description: 'Department of Food Technology' },
        ],
        ART: [
            { name: 'Arabic and Islamic Studies', code: 'AIS', description: 'Department of Arabic and Islamic Studies' },
            { name: 'Archaeology and Anthropology', code: 'AAT', description: 'Department of Archaeology and Anthropology' },
            { name: 'Communication and Language Arts', code: 'CLA', description: 'Department of Communication and Language Arts' },
            { name: 'English', code: 'ENG', description: 'Department of English' },
            { name: 'European Studies', code: 'EUS', description: 'Department of European Studies' },
            { name: 'History', code: 'HIS', description: 'Department of History' },
            { name: 'Linguistics', code: 'LIN', description: 'Department of Linguistics' },
            { name: 'Music', code: 'MUS', description: 'Department of Music' },
            { name: 'Philosophy', code: 'PHI', description: 'Department of Philosophy' },
            { name: 'Religious Studies', code: 'RES', description: 'Department of Religious Studies' },
            { name: 'Theatre Arts', code: 'THA', description: 'Department of Theatre Arts' },
        ],
        BMS: [
            { name: 'Anatomy', code: 'ANA', description: 'Department of Anatomy' },
            { name: 'Biochemistry', code: 'BCH', description: 'Department of Biochemistry' },
            { name: 'Physiology', code: 'PHY', description: 'Department of Physiology' },
            { name: 'Medical Microbiology and Parasitology', code: 'BMSMMP', description: 'Department of Medical Microbiology and Parasitology' },
        ],
        BCS: [
            { name: 'Chemical Pathology', code: 'CHP', description: 'Department of Chemical Pathology' },
            { name: 'Hematology', code: 'HEM', description: 'Department of Hematology' },
            { name: 'Medical Microbiology and Parasitology', code: 'BCSMMP', description: 'Department of Medical Microbiology and Parasitology' },
            { name: 'Pathology (Anatomic Pathology)', code: 'PATH', description: 'Department of Pathology (Anatomic Pathology)' },
            { name: 'Pharmacology and Therapeutics', code: 'PHTH', description: 'Department of Pharmacology and Therapeutics' },
        ],
        CLI: [
            { name: 'Medicine', code: 'MED', description: 'Department of Medicine' },
            { name: 'Obstetrics and Gynaecology', code: 'OBG', description: 'Department of Obstetrics and Gynaecology' },
            { name: 'Psychiatry', code: 'PSY', description: 'Department of Psychiatry' },
            { name: 'Preventive Medicine and Primary Care', code: 'PMPC', description: 'Department of Preventive Medicine and Primary Care' },
            { name: 'Surgery', code: 'SUR', description: 'Department of Surgery' },
        ],
        COM: [
            { name: 'Computer Science and Artificial Intelligence', code: 'CSAI', description: 'Department of Computer Science and Artificial Intelligence' },
            { name: 'Software Engineering', code: 'SWE', description: 'Department of Software Engineering' },
            { name: 'Data Science', code: 'DSC', description: 'Department of Data Science' },
            { name: 'Information and Communications Technology', code: 'ICT', description: 'Department of Information and Communications Technology' },
        ],
        DEN: [
            { name: 'Child Dental Health', code: 'CDH', description: 'Department of Child Dental Health' },
            { name: 'Oral and Maxillofacial Surgery', code: 'OMS', description: 'Department of Oral and Maxillofacial Surgery' },
            { name: 'Preventive and Community Dentistry', code: 'PCD', description: 'Department of Preventive and Community Dentistry' },
            { name: 'Restorative Dentistry', code: 'RDE', description: 'Department of Restorative Dentistry' },
        ],
        EMS: [
            { name: 'Accounting', code: 'ACC', description: 'Department of Accounting' },
            { name: 'Business Administration', code: 'BUS', description: 'Department of Business Administration' },
            { name: 'Finance', code: 'FIN', description: 'Department of Finance' },
            { name: 'Insurance', code: 'INS', description: 'Department of Insurance' },
            { name: 'Marketing', code: 'MKT', description: 'Department of Marketing' },
        ],
        EDU: [
            { name: 'Adult Education', code: 'ADE', description: 'Department of Adult Education' },
            { name: 'Educational Management', code: 'EDMT', description: 'Department of Educational Management' },
            { name: 'Guidance and Counselling', code: 'GNC', description: 'Department of Guidance and Counselling' },
            { name: 'Human Kinetics and Health Education', code: 'HKHE', description: 'Department of Human Kinetics and Health Education' },
            { name: 'Library, Archival and Information Studies', code: 'LAIS', description: 'Department of Library, Archival and Information Studies' },
            { name: 'Special Education', code: 'SPE', description: 'Department of Special Education' },
            { name: 'Teacher Education', code: 'TEE', description: 'Department of Teacher Education' },
        ],
        EDM: [
            { name: 'Architecture', code: 'ARC', description: 'Department of Architecture' },
            { name: 'Building', code: 'BLD', description: 'Department of Building' },
            { name: 'Estate Management', code: 'EST', description: 'Department of Estate Management' },
            { name: 'Quantity Surveying', code: 'QSV', description: 'Department of Quantity Surveying' },
            { name: 'Urban and Regional Planning', code: 'URP', description: 'Department of Urban and Regional Planning' },
        ],
        LAW: [
            { name: 'Public and International Law', code: 'PIL', description: 'Department of Public and International Law' },
            { name: 'Private and Business Law', code: 'PBL', description: 'Department of Private and Business Law' },
        ],
        PHA: [
            { name: 'Pharmaceutics and Industrial Pharmacy', code: 'PIP', description: 'Department of Pharmaceutics and Industrial Pharmacy' },
            { name: 'Pharmaceutical Chemistry', code: 'PHC', description: 'Department of Pharmaceutical Chemistry' },
            { name: 'Pharmacology', code: 'PKG', description: 'Department of Pharmacology' },
            { name: 'Pharmacognosy', code: 'PCG', description: 'Department of Pharmacognosy' },
            { name: 'Clinical Pharmacy and Pharmacy Administration', code: 'CPPA', description: 'Department of Clinical Pharmacy and Pharmacy Administration' },
        ],
        PUH: [
            { name: 'Environmental Health Science', code: 'EHS', description: 'Department of Environmental Health Science' },
            { name: 'Epidemiology, Medical Statistics and Environmental Health', code: 'EMSE', description: 'Department of Epidemiology, Medical Statistics and Environmental Health (EMSEH)' },
            { name: 'Health Education and Promotion', code: 'HEP', description: 'Department of Health Education and Promotion' },
            { name: 'Health Policy and Management', code: 'HPM', description: 'Department of Health Policy and Management' },
        ],
        RNR: [
            { name: 'Aquaculture and Fisheries Management', code: 'AFM', description: 'Department of Aquaculture and Fisheries Management' },
            { name: 'Forest Resources Management', code: 'RNRFRM', description: 'Department of Forest Resources Management' },
            { name: 'Wildlife and Ecotourism Management', code: 'WEM', description: 'Department of Wildlife and Ecotourism Management' },
            { name: 'Wood Products Engineering', code: 'WPE', description: 'Department of Wood Products Engineering' },
        ],
        SCI: [
            { name: 'Botany (Plant Biology)', code: 'BOT', description: 'Department of Botany (Plant Biology)' },
            { name: 'Chemistry', code: 'CHM', description: 'Department of Chemistry' },
            { name: 'Computer Science', code: 'CSC', description: 'Department of Computer Science (original department, established 1974)' },
            { name: 'Geology', code: 'GEO', description: 'Department of Geology' },
            { name: 'Industrial Chemistry', code: 'ICH', description: 'Department of Industrial Chemistry' },
            { name: 'Mathematics', code: 'MAT', description: 'Department of Mathematics' },
            { name: 'Microbiology', code: 'MIC', description: 'Department of Microbiology' },
            { name: 'Physics', code: 'PHX', description: 'Department of Physics' },
            { name: 'Statistics', code: 'STA', description: 'Department of Statistics' },
            { name: 'Zoology', code: 'ZOO', description: 'Department of Zoology' },
        ],
        SOC: [
            { name: 'Economics', code: 'ECO', description: 'Department of Economics' },
            { name: 'Geography', code: 'GEG', description: 'Department of Geography' },
            { name: 'Political Science', code: 'POL', description: 'Department of Political Science' },
            { name: 'Psychology', code: 'PSC', description: 'Department of Psychology' },
            { name: 'Sociology', code: 'SOL', description: 'Department of Sociology' },
        ],
        TEC: [
            { name: 'Agricultural and Environmental Engineering', code: 'AEE', description: 'Department of Agricultural and Environmental Engineering' },
            { name: 'Civil Engineering', code: 'CVE', description: 'Department of Civil Engineering' },
            { name: 'Chemical Engineering', code: 'CHE', description: 'Department of Chemical Engineering' },
            { name: 'Computer Engineering', code: 'CPE', description: 'Department of Computer Engineering' },
            { name: 'Electrical and Electronic Engineering', code: 'EEE', description: 'Department of Electrical and Electronic Engineering' },
            { name: 'Food Engineering', code: 'FOE', description: 'Department of Food Engineering' },
            { name: 'Industrial and Production Engineering', code: 'IPE', description: 'Department of Industrial and Production Engineering' },
            { name: 'Mechanical Engineering', code: 'MEE', description: 'Department of Mechanical Engineering' },
            { name: 'Petroleum Engineering', code: 'PTE', description: 'Department of Petroleum Engineering' },
        ],
        VET: [
            { name: 'Veterinary Anatomy', code: 'VAN', description: 'Department of Veterinary Anatomy' },
            { name: 'Veterinary Physiology, Biochemistry and Pharmacology', code: 'VPBP', description: 'Department of Veterinary Physiology, Biochemistry and Pharmacology' },
            { name: 'Veterinary Microbiology and Parasitology', code: 'VMP', description: 'Department of Veterinary Microbiology and Parasitology' },
            { name: 'Veterinary Pathology', code: 'VPA', description: 'Department of Veterinary Pathology' },
            { name: 'Veterinary Public Health and Preventive Medicine', code: 'VPHP', description: 'Department of Veterinary Public Health and Preventive Medicine' },
            { name: 'Veterinary Surgery and Radiology', code: 'VSR', description: 'Department of Veterinary Surgery and Radiology' },
            { name: 'Veterinary Medicine and Theriogenology', code: 'VMT', description: 'Department of Veterinary Medicine and Theriogenology' },
        ],
    };

    for (const [facultyCode, departments] of Object.entries(departmentsByFacultyCode)) {
        const faculty = await facultyRepository.findOneBy({ code: facultyCode });
        if (!faculty) {
            console.warn(`⚠️  Faculty with code "${facultyCode}" not found. Skipping its departments.`);
            continue;
        }

        for (const data of departments) {
            const existing = await departmentRepository.findOne({
                where: { faculty: { id: faculty.id }, code: data.code },
            });

            if (existing) {
                await departmentRepository.update(
                    { id: existing.id },
                    { name: data.name, description: data.description },
                );
            } else {
                await departmentRepository.save(
                    departmentRepository.create({ ...data, faculty }),
                );
            }
        }
    }
};
