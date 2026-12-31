package com.govnext.backend.config;

import com.govnext.backend.entity.Job;
import com.govnext.backend.entity.Scheme;
import com.govnext.backend.repository.JobRepository;
import com.govnext.backend.repository.SchemeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(JobRepository jobRepository, SchemeRepository schemeRepository) {
        return args -> {
            if (jobRepository.count() == 0) {

                jobRepository.save(new Job(
                    "Combined Graduate Level (CGL) Exam 2025",
                    "Staff Selection Commission (SSC)",
                    "SSC CGL is conducted for recruitment to various Group B and Group C posts in Government of India Ministries, Departments and Organisations. Posts include Assistant Section Officer, Inspector, Sub-Inspector and more.",
                    "Pan India",
                    47600.0,
                    "https://ssc.gov.in",
                    "2025-03-31",
                    "17727",
                    "Bachelor's Degree in any discipline from a recognized University. Age: 18-32 years."
                ));

                jobRepository.save(new Job(
                    "Civil Services Examination (IAS/IPS/IFS) 2025",
                    "Union Public Service Commission (UPSC)",
                    "The Civil Services Examination is conducted by UPSC for recruitment to the Indian Administrative Service (IAS), Indian Police Service (IPS), Indian Foreign Service (IFS) and other All India Services and Group A Central Services.",
                    "Pan India",
                    56100.0,
                    "https://upsc.gov.in",
                    "2025-02-28",
                    "1056",
                    "Bachelor's Degree from a recognized University. Age: 21-32 years (relaxation for reserved categories)."
                ));

                jobRepository.save(new Job(
                    "IBPS PO (Probationary Officer) 2025",
                    "Institute of Banking Personnel Selection (IBPS)",
                    "IBPS PO exam is for recruitment of Probationary Officers in participating Public Sector Banks including Bank of Baroda, Bank of India, Canara Bank, Union Bank of India and others.",
                    "Pan India",
                    52000.0,
                    "https://ibps.in",
                    "2025-04-30",
                    "4455",
                    "Graduate Degree in any discipline. Age: 20-30 years. Basic computer knowledge required."
                ));

                jobRepository.save(new Job(
                    "IBPS Clerk 2025",
                    "Institute of Banking Personnel Selection (IBPS)",
                    "IBPS Clerk exam is conducted for clerical cadre posts in participating public sector banks. It is one of the most sought-after government banking jobs in India.",
                    "Pan India",
                    28000.0,
                    "https://ibps.in",
                    "2025-05-15",
                    "6128",
                    "Graduate Degree from a recognized University. Age: 20-28 years. Proficiency in local language required."
                ));

                jobRepository.save(new Job(
                    "Junior Engineer (Civil/Electrical/Mechanical)",
                    "Staff Selection Commission (SSC JE)",
                    "SSC Junior Engineer exam for recruitment of Junior Engineers in various central government departments including CPWD, MES, CWC, CSIR and BRO.",
                    "Pan India",
                    35400.0,
                    "https://ssc.gov.in",
                    "2025-06-30",
                    "968",
                    "Diploma or Degree in Civil/Electrical/Mechanical Engineering. Age: 18-32 years."
                ));

                jobRepository.save(new Job(
                    "SBI PO (Probationary Officer) 2025",
                    "State Bank of India (SBI)",
                    "SBI PO is one of the most prestigious banking examinations in India. Selected candidates are posted as Probationary Officers in the various branches of State Bank of India across the country.",
                    "Pan India",
                    52000.0,
                    "https://sbi.co.in/careers",
                    "2025-03-15",
                    "2000",
                    "Graduate Degree in any discipline. Age: 21-30 years."
                ));

                jobRepository.save(new Job(
                    "SBI Clerk (Junior Associate) 2025",
                    "State Bank of India (SBI)",
                    "SBI Clerk recruitment for Junior Associates (Customer Support & Sales) in clerical cadre. One of the highest number of vacancies released by SBI every year.",
                    "Pan India",
                    26000.0,
                    "https://sbi.co.in/careers",
                    "2025-04-10",
                    "8773",
                    "12th Pass (Higher Secondary) for some states; Graduate for others. Age: 20-28 years."
                ));

                jobRepository.save(new Job(
                    "DRDO Scientist 'B' 2025",
                    "Defence Research and Development Organisation (DRDO)",
                    "DRDO recruits Scientist B through CEPTAM for various disciplines including Computer Science, Electronics, Mechanical, Civil and more. Work on cutting-edge defence technology projects.",
                    "Pan India",
                    56100.0,
                    "https://drdo.gov.in/drdo/ceptam",
                    "2025-05-01",
                    "635",
                    "B.E/B.Tech in relevant discipline from recognized University. Age: 18-28 years."
                ));

                jobRepository.save(new Job(
                    "RRB NTPC (Non-Technical Popular Categories) 2025",
                    "Railway Recruitment Boards (RRB)",
                    "RRB NTPC is for recruitment to various non-technical posts in Indian Railways such as Junior Clerk cum Typist, Station Master, Goods Guard, Commercial Apprentice and Traffic Apprentice.",
                    "Pan India",
                    35400.0,
                    "https://indianrailways.gov.in",
                    "2025-07-31",
                    "11558",
                    "12th Pass / Graduate depending on post. Age: 18-30 years (relaxation applicable)."
                ));

                jobRepository.save(new Job(
                    "RRB Group D 2025",
                    "Railway Recruitment Boards (RRB)",
                    "RRB Group D recruitment is for Track Maintainer, Helper/Assistant in various technical departments of Indian Railways, and other posts in Level 1 of 7th CPC Pay Matrix.",
                    "Pan India",
                    18000.0,
                    "https://indianrailways.gov.in",
                    "2025-08-31",
                    "103769",
                    "10th Pass (Matriculation) + ITI or 10th Pass with 2 years experience. Age: 18-33 years."
                ));

                jobRepository.save(new Job(
                    "NDA & NA Examination 2025",
                    "Union Public Service Commission (UPSC)",
                    "NDA exam for entry into Army, Navy and Air Force wings of National Defence Academy and Naval Academy. One of the most prestigious defence service examinations.",
                    "Pan India",
                    56100.0,
                    "https://upsc.gov.in",
                    "2025-01-14",
                    "400",
                    "12th Pass (PCM for Air Force/Navy). Age: 16.5-19.5 years. Only unmarried male/female candidates."
                ));

                jobRepository.save(new Job(
                    "CHSL (Combined Higher Secondary Level) 2025",
                    "Staff Selection Commission (SSC)",
                    "SSC CHSL exam for recruitment to posts of LDC/JSA, PA/SA and DEO in various Ministries/Departments and Organisations of Government of India.",
                    "Pan India",
                    25500.0,
                    "https://ssc.gov.in",
                    "2025-06-01",
                    "3712",
                    "10+2 (Higher Secondary) from a recognized Board. Age: 18-27 years."
                ));

                jobRepository.save(new Job(
                    "NEET PG / Medical Officer Recruitment 2025",
                    "National Board of Examinations (NBE)",
                    "Recruitment of Medical Officers and Specialists in Government hospitals and health departments across India including AIIMS, ESIC and State Health Services.",
                    "Pan India",
                    70000.0,
                    "https://natboard.edu.in",
                    "2025-04-30",
                    "5000",
                    "MBBS from a recognized Medical College. Age: up to 35 years (relaxation for PG holders)."
                ));

                jobRepository.save(new Job(
                    "ISRO Scientist/Engineer SC 2025",
                    "Indian Space Research Organisation (ISRO)",
                    "ISRO recruits Scientists/Engineers for various centres like VSSC, ISAC, SAC etc. Work on India's space missions including Chandrayaan and Gaganyaan programs.",
                    "Bangalore / Pan India",
                    56100.0,
                    "https://isro.gov.in/careers",
                    "2025-03-20",
                    "320",
                    "B.E/B.Tech with 65% marks in relevant engineering discipline. Age: up to 35 years."
                ));

                jobRepository.save(new Job(
                    "Income Tax Inspector / MTS 2025",
                    "Staff Selection Commission (SSC)",
                    "Recruitment of Income Tax Inspectors, Tax Assistants and Multi Tasking Staff (MTS) for the Income Tax Department under CBDT.",
                    "Pan India",
                    29200.0,
                    "https://ssc.gov.in",
                    "2025-05-31",
                    "1200",
                    "Graduate Degree for Inspector/TA; 10th Pass for MTS. Age: 18-30 years."
                ));

                System.out.println(">>> 15 Government Jobs Seeded Successfully with Official Links!");
            }

            if (schemeRepository.count() == 0) {
                Scheme scheme1 = new Scheme();
                scheme1.setName("PM Internship Scheme");
                scheme1.setCategory("Skill Development");
                scheme1.setDescription("Provides internship opportunities in top 500 companies to youth aged 21-24 years to gain real-world experience.");
                scheme1.setBenefits("Monthly stipend of Rs 5,000 + One-time allowance Rs 6,000. Insurance coverage under PM Jeevan Jyoti Bima Yojana.");
                scheme1.setMinAge(21);
                scheme1.setMaxAge(24);

                Scheme scheme2 = new Scheme();
                scheme2.setName("Pradhan Mantri Kaushal Vikas Yojana (PMKVY)");
                scheme2.setCategory("Skill Development");
                scheme2.setDescription("Flagship scheme of Ministry of Skill Development for skill certification and reward to youth with a focus on first-time workers and previous learning.");
                scheme2.setBenefits("Free skill training, certification recognized by industry, monetary reward on certification.");
                scheme2.setMinAge(18);
                scheme2.setMaxAge(35);

                Scheme scheme3 = new Scheme();
                scheme3.setName("Post Matric Scholarship (SC Students)");
                scheme3.setCategory("Education");
                scheme3.setDescription("Scholarship for Scheduled Caste students studying at post-matriculation level to enable them to complete their education.");
                scheme3.setBenefits("Maintenance allowance + course fees reimbursement. Covers hostel, study tour, thesis charges.");
                scheme3.setMinAge(15);
                scheme3.setMaxAge(35);
                scheme3.setMaxIncome(250000.0);

                Scheme scheme4 = new Scheme();
                scheme4.setName("National Means-cum-Merit Scholarship");
                scheme4.setCategory("Education");
                scheme4.setDescription("Scheme to award scholarships to meritorious students from economically weaker sections to arrest their dropout at Class VIII.");
                scheme4.setBenefits("Rs 12,000 per annum scholarship from Class IX to XII.");
                scheme4.setMinAge(13);
                scheme4.setMaxAge(18);
                scheme4.setMaxIncome(150000.0);

                Scheme scheme5 = new Scheme();
                scheme5.setName("Stand Up India Scheme");
                scheme5.setCategory("Employment");
                scheme5.setDescription("Facilitates bank loans between Rs 10 lakh and Rs 1 crore to at least one SC or ST borrower and at least one woman borrower per bank branch.");
                scheme5.setBenefits("Bank loans from Rs 10 lakh to Rs 1 crore for greenfield enterprise.");
                scheme5.setMinAge(18);
                scheme5.setTargetGender("ALL");

                schemeRepository.save(scheme1);
                schemeRepository.save(scheme2);
                schemeRepository.save(scheme3);
                schemeRepository.save(scheme4);
                schemeRepository.save(scheme5);
                System.out.println(">>> 5 Government Schemes Seeded Successfully!");
            }
        };
    }
}