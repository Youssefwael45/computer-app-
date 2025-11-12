-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 05, 2025 at 01:09 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `cypher`
--

-- --------------------------------------------------------

--
-- Table structure for table `attachment`
--

CREATE TABLE `attachment` (
  `attachment_id` int(11) NOT NULL,
  `uploader_id` int(11) NOT NULL COMMENT 'FK to user.user_id',
  `linked_entity` enum('report','program','conversation','triage','organization','bounty','user_verification') NOT NULL,
  `entity_id` int(11) NOT NULL,
  `filename` varchar(255) NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `mime_type` varchar(100) DEFAULT NULL,
  `file_size_kb` decimal(10,2) DEFAULT NULL,
  `is_sensitive` tinyint(1) DEFAULT 0,
  `uploaded_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `attachment`
--

INSERT INTO `attachment` (`attachment_id`, `uploader_id`, `linked_entity`, `entity_id`, `filename`, `file_path`, `mime_type`, `file_size_kb`, `is_sensitive`, `uploaded_at`, `updated_at`) VALUES
(1, 1, 'report', 1, 'xss_proof.png', 'uploads/1/xss_proof.png', 'image/png', 230.50, 1, '2025-10-24 13:49:53', '2025-10-24 13:49:53'),
(2, 2, 'report', 2, 'idor_video.mov', 'uploads/2/idor_video.mov', 'video/quicktime', 12040.00, 1, '2025-10-24 13:49:53', '2025-10-24 13:49:53'),
(3, 1, 'report', 3, 'rce_poc.txt', 'uploads/3/rce_poc.txt', 'text/plain', 2.50, 1, '2025-10-24 13:49:53', '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `audit_log`
--

CREATE TABLE `audit_log` (
  `log_id` int(11) NOT NULL,
  `actor_id` int(11) DEFAULT NULL COMMENT 'FK to user.user_id',
  `action_type` varchar(100) NOT NULL,
  `target_table` varchar(100) DEFAULT NULL,
  `target_id` int(11) DEFAULT NULL,
  `metadata` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'JSON type for structured logging' CHECK (json_valid(`metadata`)),
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `audit_log`
--

INSERT INTO `audit_log` (`log_id`, `actor_id`, `action_type`, `target_table`, `target_id`, `metadata`, `ip_address`, `user_agent`, `created_at`) VALUES
(1, 1, 'user_login', 'user', 1, '{\"browser\": \"Chrome\"}', '197.45.33.101', NULL, '2025-10-24 13:49:53'),
(2, 1, 'submit_report', 'vulnerability_report', 1, '{\"program_id\": 1}', '197.45.33.101', NULL, '2025-10-24 13:49:53'),
(3, 8, 'triage_report', 'triage', 1, '{\"new_status\": \"approved\"}', '156.200.1.10', NULL, '2025-10-24 13:49:53'),
(4, 7, 'issue_bounty', 'bounty', 1, '{\"amount\": 1000}', '156.200.1.5', NULL, '2025-10-24 13:49:53'),
(5, 2, 'submit_report', 'vulnerability_report', 5, '{\"program_id\": 3}', '102.50.60.70', NULL, '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `bounty`
--

CREATE TABLE `bounty` (
  `bounty_id` int(11) NOT NULL,
  `report_id` int(11) NOT NULL,
  `researcher_id` int(11) NOT NULL,
  `program_id` int(11) NOT NULL,
  `organization_id` int(11) DEFAULT NULL,
  `triage_id` int(11) DEFAULT NULL,
  `negotiation_id` int(11) DEFAULT NULL,
  `bounty_amount` decimal(12,2) NOT NULL,
  `bonus_amount` decimal(12,2) DEFAULT 0.00,
  `tax_deduction` decimal(10,2) DEFAULT 0.00,
  `currency` varchar(10) DEFAULT 'EGP',
  `payment_status` enum('pending','approved','rejected','paid','cancelled') DEFAULT 'pending',
  `issued_by` int(11) DEFAULT NULL COMMENT 'FK to staff.staff_id',
  `issued_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `bounty`
--

INSERT INTO `bounty` (`bounty_id`, `report_id`, `researcher_id`, `program_id`, `organization_id`, `triage_id`, `negotiation_id`, `bounty_amount`, `bonus_amount`, `tax_deduction`, `currency`, `payment_status`, `issued_by`, `issued_at`, `updated_at`, `notes`) VALUES
(1, 1, 1, 1, 1, NULL, NULL, 1000.00, 100.00, 0.00, 'EGP', 'approved', 7, '2025-10-24 13:49:53', '2025-10-24 13:49:53', NULL),
(3, 2, 2, 1, 1, NULL, NULL, 750.00, 500.00, 0.00, 'EGP', 'pending', 7, '2025-11-05 14:05:35', '2025-11-05 14:07:55', 'bounty for the IDOR vulnerability (Report #2). Includes a small bonus for a well-written report.');

-- --------------------------------------------------------

--
-- Table structure for table `disclosure_request`
--

CREATE TABLE `disclosure_request` (
  `request_id` int(11) NOT NULL,
  `report_id` int(11) NOT NULL,
  `requested_by_user_id` int(11) NOT NULL COMMENT 'FK to user.user_id',
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `requested_date` datetime DEFAULT current_timestamp(),
  `agreed_disclosure_date` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `negotiation`
--

CREATE TABLE `negotiation` (
  `negotiation_id` int(11) NOT NULL,
  `report_id` int(11) NOT NULL,
  `researcher_id` int(11) NOT NULL,
  `program_owner_id` int(11) NOT NULL COMMENT 'FK to organization_member.organization_member_id',
  `program_id` int(11) NOT NULL,
  `status` enum('pending','in_progress','accepted','rejected','cancelled','expired') DEFAULT 'pending',
  `final_offer` decimal(12,2) DEFAULT NULL,
  `agreement_reached` tinyint(1) DEFAULT 0,
  `agreement_timestamp` datetime DEFAULT NULL,
  `expires_at` datetime DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `negotiation`
--

INSERT INTO `negotiation` (`negotiation_id`, `report_id`, `researcher_id`, `program_owner_id`, `program_id`, `status`, `final_offer`, `agreement_reached`, `agreement_timestamp`, `expires_at`, `notes`, `created_at`, `updated_at`) VALUES
(1, 3, 1, 5, 2, 'in_progress', NULL, 0, NULL, NULL, NULL, '2025-10-24 13:49:53', '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `negotiation_offer`
--

CREATE TABLE `negotiation_offer` (
  `offer_id` int(11) NOT NULL,
  `negotiation_id` int(11) NOT NULL,
  `sender_id` int(11) NOT NULL COMMENT 'FK to user.user_id',
  `role` enum('researcher','program_owner','system') NOT NULL,
  `message` text DEFAULT NULL,
  `is_counter_offer` tinyint(1) DEFAULT 0,
  `accepted` tinyint(1) DEFAULT 0,
  `rejected` tinyint(1) DEFAULT 0,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `negotiation_offer`
--

INSERT INTO `negotiation_offer` (`offer_id`, `negotiation_id`, `sender_id`, `role`, `message`, `is_counter_offer`, `accepted`, `rejected`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'researcher', 'For a Critical RCE, I request $10,000 and access to test the staging environment.', 0, 0, 0, '2025-10-24 13:49:53', '2025-10-24 13:49:53'),
(2, 1, 5, 'program_owner', 'This is a high price. We can offer $7,000. We cannot offer staging access at this time.', 1, 0, 0, '2025-10-24 13:49:53', '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `negotiation_offer_item`
--

CREATE TABLE `negotiation_offer_item` (
  `item_id` int(11) NOT NULL,
  `offer_id` int(11) NOT NULL,
  `item_type` enum('BOUNTY','SCOPE_ACCESS','TIME_EXTENSION','OTHER') NOT NULL,
  `value_numeric` decimal(12,2) DEFAULT NULL,
  `value_text` varchar(255) DEFAULT NULL,
  `currency` varchar(10) DEFAULT 'EGP'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `negotiation_offer_item`
--

INSERT INTO `negotiation_offer_item` (`item_id`, `offer_id`, `item_type`, `value_numeric`, `value_text`, `currency`) VALUES
(1, 1, 'BOUNTY', 10000.00, NULL, 'EGP'),
(2, 1, 'SCOPE_ACCESS', NULL, 'Full access to staging.cartona.com', NULL),
(3, 2, 'BOUNTY', 7000.00, NULL, 'EGP');

-- --------------------------------------------------------

--
-- Table structure for table `organization`
--

CREATE TABLE `organization` (
  `organization_id` int(11) NOT NULL,
  `owner_user_id` int(11) DEFAULT NULL COMMENT 'organization_member_id who owns this. Set to NULLABLE to break circular dependency.',
  `name` varchar(255) NOT NULL,
  `legal_name` varchar(255) DEFAULT NULL,
  `industry` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `mission_statement` text DEFAULT NULL,
  `website_url` varchar(255) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `country` varchar(100) DEFAULT 'Egypt',
  `city` varchar(100) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `tax_id` varchar(100) DEFAULT NULL,
  `verification_status` enum('pending','verified','rejected') DEFAULT 'pending',
  `verification_date` datetime DEFAULT NULL,
  `joined_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_active` tinyint(1) DEFAULT 1,
  `reputation_score` decimal(5,2) DEFAULT 0.00,
  `avg_response_time` decimal(6,2) DEFAULT NULL,
  `avg_resolution_time` decimal(6,2) DEFAULT NULL,
  `total_reports_received` int(11) DEFAULT 0,
  `total_reports_resolved` int(11) DEFAULT 0,
  `total_paid_bounties` decimal(12,2) DEFAULT 0.00,
  `currency_preference` varchar(10) DEFAULT 'EGP',
  `ndas_required` tinyint(1) DEFAULT 0,
  `public_visibility` enum('public','private','invite_only') DEFAULT 'public',
  `notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `organization`
--

INSERT INTO `organization` (`organization_id`, `owner_user_id`, `name`, `legal_name`, `industry`, `description`, `mission_statement`, `website_url`, `logo`, `country`, `city`, `address`, `tax_id`, `verification_status`, `verification_date`, `joined_at`, `updated_at`, `is_active`, `reputation_score`, `avg_response_time`, `avg_resolution_time`, `total_reports_received`, `total_reports_resolved`, `total_paid_bounties`, `currency_preference`, `ndas_required`, `public_visibility`, `notes`) VALUES
(1, 4, 'NileTech Solutions', 'NileTech S.A.E', 'Fintech', 'Digital payments provider for Egypt.', NULL, 'https://niletech.com', NULL, 'Egypt', NULL, NULL, NULL, 'pending', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:53', 1, 0.00, NULL, NULL, 0, 0, 0.00, 'EGP', 0, 'public', NULL),
(2, 5, 'Cartona', 'Cartona S.A.E', 'E-commerce', 'B2B E-commerce marketplace.', NULL, 'https://cartona.com', NULL, 'Egypt', NULL, NULL, NULL, 'pending', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:53', 1, 0.00, NULL, NULL, 0, 0, 0.00, 'EGP', 0, 'public', NULL),
(3, 6, 'Swvl', 'Swvl Inc.', 'Transport', 'Mass transit and shared mobility solutions.', NULL, 'https://swvl.com', NULL, 'Egypt', NULL, NULL, NULL, 'pending', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:53', 1, 0.00, NULL, NULL, 0, 0, 0.00, 'EGP', 0, 'public', NULL),
(5, 6, 'Tech Innovations Inc.', 'Tech Innovations Incorporated', 'Technology', 'A company focused on innovative tech solutions.', 'To innovate and improve lives through technology.', 'https://www.techinnovations.com', 'logo.png', 'USA', 'New York', '123 Tech Street', '123456789', 'verified', '2023-10-01 00:00:00', '2025-10-31 14:45:49', '2025-10-31 14:45:49', 1, 95.50, 2.50, 5.00, 100, 90, 50000.00, 'USD', 1, 'public', 'Additional notes here.'),
(6, 6, 'Tech Innovations Inc.', 'Tech Innovations Incorporated', 'Technology', 'A company focused on innovative tech solutions.', 'To innovate and improve lives through technology.', 'https://www.techinnovations.com', 'logo.png', 'USA', 'New York', '123 Tech Street', '123456789', 'verified', '2023-10-01 00:00:00', '2025-10-31 14:54:02', '2025-10-31 14:54:02', 1, 95.50, 2.50, 5.00, 100, 90, 50000.00, 'USD', 1, 'public', 'Additional notes here.'),
(11, 5, 'Cartona Solutions', 'Cartona Solutions LLC', 'E-commerce', 'A leading provider of B2B e-commerce platforms.', 'To empower retailers and streamline the supply chain.', 'https://www.cartona.com', 'cartona_logo.png', 'Egypt', 'Cairo', '123 Business Hub, New Cairo', '987-654-321', 'pending', NULL, '2025-11-05 12:54:05', '2025-11-05 12:54:05', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'EGP', NULL, 'public', 'Initial organization setup for the main owner.');

-- --------------------------------------------------------

--
-- Table structure for table `organization_contact`
--

CREATE TABLE `organization_contact` (
  `contact_id` int(11) NOT NULL,
  `organization_id` int(11) NOT NULL,
  `contact_type` enum('email','phone','security_email','support_link') NOT NULL,
  `value` varchar(255) NOT NULL,
  `contact_person` varchar(150) DEFAULT NULL,
  `contact_role` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `organization_contact`
--

INSERT INTO `organization_contact` (`contact_id`, `organization_id`, `contact_type`, `value`, `contact_person`, `contact_role`) VALUES
(1, 1, 'security_email', 'security@niletech.com', 'Fatma Ali', NULL),
(2, 1, 'phone', '+20111222333', 'Support', NULL),
(3, 2, 'security_email', 'security@cartona.com', 'Mona Helmy', NULL),
(4, 3, 'security_email', 'security@swvl.com', 'Hassan Ibrahim', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `organization_member`
--

CREATE TABLE `organization_member` (
  `organization_member_id` int(11) NOT NULL COMMENT 'PK, FK to user.user_id',
  `organization_id` int(11) NOT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `job_title` varchar(150) DEFAULT NULL,
  `work_phone` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `organization_member`
--

INSERT INTO `organization_member` (`organization_member_id`, `organization_id`, `full_name`, `job_title`, `work_phone`) VALUES
(4, 1, 'Fatma Ali', 'Security Manager', NULL),
(5, 2, 'Mona Helmy', 'CTO', NULL),
(6, 3, 'Hassan Ibrahim', 'DevOps Lead', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `organization_social_media`
--

CREATE TABLE `organization_social_media` (
  `social_id` int(11) NOT NULL,
  `organization_id` int(11) NOT NULL,
  `platform_name` varchar(100) NOT NULL COMMENT 'e.g., LinkedIn, Twitter, GitHub',
  `url` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `organization_social_media`
--

INSERT INTO `organization_social_media` (`social_id`, `organization_id`, `platform_name`, `url`) VALUES
(1, 1, 'LinkedIn', 'https://linkedin.com/company/niletech'),
(2, 2, 'Twitter', 'https://twitter.com/cartona'),
(3, 3, 'LinkedIn', 'https://linkedin.com/company/swvl');

-- --------------------------------------------------------

--
-- Table structure for table `payment_method`
--

CREATE TABLE `payment_method` (
  `method_id` int(11) NOT NULL,
  `method_name` varchar(100) NOT NULL COMMENT 'e.g., PayPal, Bank Transfer, Crypto',
  `type` enum('ONLINE','BANK','CRYPTO') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `payment_method`
--

INSERT INTO `payment_method` (`method_id`, `method_name`, `type`) VALUES
(1, 'PayPal', 'ONLINE'),
(2, 'Bank Transfer (EGP)', 'BANK'),
(3, 'Wise', 'ONLINE'),
(4, 'Crypto (USDC)', 'CRYPTO'),
(5, 'Bank Transfer (USD)', 'BANK');

-- --------------------------------------------------------

--
-- Table structure for table `payment_payout`
--

CREATE TABLE `payment_payout` (
  `payout_id` int(11) NOT NULL,
  `bounty_id` int(11) NOT NULL,
  `researcher_id` int(11) NOT NULL,
  `organization_id` int(11) DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `currency` varchar(10) DEFAULT 'EGP',
  `method_id` int(11) NOT NULL COMMENT 'FK to payment_method',
  `account_details` varchar(255) DEFAULT NULL COMMENT 'Masked or partial payment info',
  `transaction_reference` varchar(100) DEFAULT NULL,
  `payment_status` enum('initiated','processing','completed','failed','refunded','cancelled') DEFAULT 'initiated',
  `initiated_by` int(11) DEFAULT NULL COMMENT 'FK to staff.staff_id',
  `verified_by` int(11) DEFAULT NULL COMMENT 'FK to staff.staff_id',
  `verified_at` datetime DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `receipt_file` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `payment_payout`
--

INSERT INTO `payment_payout` (`payout_id`, `bounty_id`, `researcher_id`, `organization_id`, `amount`, `currency`, `method_id`, `account_details`, `transaction_reference`, `payment_status`, `initiated_by`, `verified_by`, `verified_at`, `notes`, `receipt_file`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 1, 1100.00, 'EGP', 2, NULL, NULL, 'completed', 7, 7, NULL, NULL, NULL, '2025-10-24 13:49:53', '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `program`
--

CREATE TABLE `program` (
  `program_id` int(11) NOT NULL,
  `organization_id` int(11) NOT NULL COMMENT 'Direct link to organization',
  `owner_id` int(11) NOT NULL COMMENT 'organization_member_id who manages this',
  `program_name` varchar(150) NOT NULL,
  `program_slug` varchar(150) NOT NULL,
  `description` text NOT NULL,
  `policy` text NOT NULL,
  `reward_policy` text DEFAULT NULL,
  `min_reward` decimal(10,2) DEFAULT 0.00,
  `max_reward` decimal(10,2) DEFAULT 0.00,
  `currency` enum('USD','EUR','EGP','GBP','BTC','ETH') DEFAULT 'USD',
  `submission_limit_per_day` int(11) DEFAULT 10,
  `status` enum('draft','active','paused','closed','archived') DEFAULT 'draft',
  `visibility` enum('public','private','invite_only') DEFAULT 'private',
  `is_negotiation_enabled` tinyint(1) DEFAULT 1,
  `requires_nda` tinyint(1) DEFAULT 0,
  `launch_date` datetime DEFAULT NULL,
  `closed_at` datetime DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `tags` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tags`))
) ;

--
-- Dumping data for table `program`
--

INSERT INTO `program` (`program_id`, `organization_id`, `owner_id`, `program_name`, `program_slug`, `description`, `policy`, `reward_policy`, `min_reward`, `max_reward`, `currency`, `submission_limit_per_day`, `status`, `visibility`, `is_negotiation_enabled`, `requires_nda`, `launch_date`, `closed_at`, `created_at`, `updated_at`, `tags`) VALUES
(1, 1, 4, 'NileTech Main VDP', 'niletech-vdp', 'Our main bug bounty program for all public assets.', 'Please report bugs responsibly.', NULL, 100.00, 5000.00, 'USD', 10, 'active', 'public', 1, 0, NULL, NULL, '2025-10-24 13:49:53', '2025-10-24 13:49:53', NULL),
(2, 2, 5, 'Cartona Private Program', 'cartona-private', 'Our private program for top researchers to test new features.', 'Do not disclose findings.', NULL, 200.00, 10000.00, 'USD', 10, 'active', 'invite_only', 1, 0, NULL, NULL, '2025-10-24 13:49:53', '2025-10-24 13:49:53', NULL),
(4, 3, 6, 'Swvl Public VDP', 'swvl-vdp', 'Help keep our riders safe. Report bugs in our apps and APIs.', 'Do not test live systems with user data.', NULL, 60.00, 2000.00, 'USD', 10, 'active', 'public', 1, 0, NULL, NULL, '2025-10-24 15:01:40', '2025-10-24 15:10:52', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `program_invitation`
--

CREATE TABLE `program_invitation` (
  `invitation_id` int(11) NOT NULL,
  `program_id` int(11) NOT NULL,
  `researcher_id` int(11) NOT NULL,
  `invited_by_staff_id` int(11) DEFAULT NULL COMMENT 'FK to staff.staff_id',
  `status` enum('pending','accepted','rejected') DEFAULT 'pending',
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `program_invitation`
--

INSERT INTO `program_invitation` (`invitation_id`, `program_id`, `researcher_id`, `invited_by_staff_id`, `status`, `created_at`) VALUES
(1, 2, 1, 7, 'pending', '2025-10-24 13:49:53'),
(2, 2, 2, 7, 'accepted', '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `program_scope_asset`
--

CREATE TABLE `program_scope_asset` (
  `asset_id` int(11) NOT NULL,
  `program_id` int(11) NOT NULL,
  `asset_type` enum('URL','IP_RANGE','ANDROID_APP','IOS_APP','OTHER') NOT NULL,
  `identifier` varchar(255) NOT NULL,
  `is_in_scope` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `program_scope_asset`
--

INSERT INTO `program_scope_asset` (`asset_id`, `program_id`, `asset_type`, `identifier`, `is_in_scope`) VALUES
(1, 1, 'URL', '*.niletech.com', 1),
(2, 1, 'URL', 'staging.niletech.com', 0),
(3, 2, 'URL', 'api.cartona.com', 1),
(4, 2, 'ANDROID_APP', 'com.cartona.app', 1);

-- --------------------------------------------------------

--
-- Table structure for table `report_collaborator`
--

CREATE TABLE `report_collaborator` (
  `report_id` int(11) NOT NULL,
  `researcher_id` int(11) NOT NULL,
  `role` enum('owner','collaborator') NOT NULL DEFAULT 'collaborator',
  `bounty_split_percent` decimal(5,2) DEFAULT 0.00
) ;

--
-- Dumping data for table `report_collaborator`
--

INSERT INTO `report_collaborator` (`report_id`, `researcher_id`, `role`, `bounty_split_percent`) VALUES
(1, 1, 'owner', 100.00),
(2, 2, 'owner', 100.00),
(3, 1, 'owner', 70.00),
(3, 2, 'collaborator', 30.00);

-- --------------------------------------------------------

--
-- Table structure for table `report_comment`
--

CREATE TABLE `report_comment` (
  `comment_id` int(11) NOT NULL,
  `report_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL COMMENT 'FK to user.user_id (any user type)',
  `comment_text` text NOT NULL,
  `is_internal` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `report_comment`
--

INSERT INTO `report_comment` (`comment_id`, `report_id`, `user_id`, `comment_text`, `is_internal`, `created_at`) VALUES
(1, 1, 8, 'Great find! We have confirmed this and are working on a fix.', 0, '2025-10-24 13:49:53'),
(2, 1, 1, 'Thank you! Looking forward to the bounty.', 0, '2025-10-24 13:49:53'),
(3, 1, 4, 'Fix has been deployed. Resolving report.', 1, '2025-10-24 13:49:53'),
(4, 2, 8, 'Validated. Passing to the team.', 0, '2025-10-24 13:49:53'),
(5, 3, 1, 'Please let me know if you need more details for the RCE.', 0, '2025-10-24 13:49:53'),
(6, 3, 5, 'Our team is reviewing this with high priority. Please stand by.', 0, '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `reputation_transaction`
--

CREATE TABLE `reputation_transaction` (
  `transaction_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL COMMENT 'FK to researcher.researcher_id',
  `points` int(11) NOT NULL,
  `transaction_type` enum('gain','loss') DEFAULT 'gain',
  `reason` varchar(255) NOT NULL,
  `source_report_id` int(11) DEFAULT NULL,
  `source_program_id` int(11) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `reputation_transaction`
--

INSERT INTO `reputation_transaction` (`transaction_id`, `user_id`, `points`, `transaction_type`, `reason`, `source_report_id`, `source_program_id`, `created_at`) VALUES
(1, 1, 50, 'gain', 'Valid high-severity report', 1, 1, '2025-10-24 13:49:53'),
(2, 2, 25, 'gain', 'Valid medium-severity report', 2, 1, '2025-10-24 13:49:53'),
(3, 1, 10, 'gain', 'Helpful comment on Report 3', 3, 2, '2025-10-24 13:49:53'),
(4, 2, 0, 'gain', 'Collaborator on Critical Report', 3, 2, '2025-10-24 13:49:53'),
(5, 2, -5, 'gain', 'Submitted duplicate report', NULL, NULL, '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `researcher`
--

CREATE TABLE `researcher` (
  `researcher_id` int(11) NOT NULL COMMENT 'PK, FK to user.user_id',
  `username` varchar(50) NOT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `bio` varchar(500) DEFAULT NULL COMMENT 'VARCHAR(500) instead of TEXT',
  `skills` varchar(500) DEFAULT NULL COMMENT 'VARCHAR(500) instead of TEXT',
  `reputation_score` int(11) DEFAULT 0,
  `total_reports_submitted` int(11) DEFAULT 0,
  `total_reports_approved` int(11) DEFAULT 0,
  `total_earnings` decimal(12,2) DEFAULT 0.00,
  `method_id` int(11) DEFAULT NULL COMMENT 'FK to payment_method',
  `wallet_address` varchar(255) DEFAULT NULL COMMENT 'Security: Must be ENCRYPTED by the application',
  `is_verified_researcher` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `researcher`
--

INSERT INTO `researcher` (`researcher_id`, `username`, `full_name`, `country`, `city`, `profile_picture`, `bio`, `skills`, `reputation_score`, `total_reports_submitted`, `total_reports_approved`, `total_earnings`, `method_id`, `wallet_address`, `is_verified_researcher`) VALUES
(1, 'ahmed_hacker', 'Ahmed Mostafa', 'Egypt', NULL, NULL, NULL, NULL, 150, 0, 0, 0.00, 1, NULL, 1),
(2, 'sara_sec', 'Sara Lutfi', 'Egypt', NULL, NULL, NULL, NULL, 75, 0, 0, 0.00, 2, NULL, 1),
(3, 'khaled_hunter', 'Khaled Ibrahim', 'Egypt', NULL, NULL, NULL, NULL, 0, 0, 0, 0.00, 1, NULL, 0);

-- --------------------------------------------------------

--
-- Table structure for table `staff`
--

CREATE TABLE `staff` (
  `staff_id` int(11) NOT NULL COMMENT 'PK, FK to user.user_id',
  `full_name` varchar(255) DEFAULT NULL,
  `team_id` int(11) DEFAULT NULL COMMENT 'FK to team table',
  `role_id` int(11) DEFAULT NULL COMMENT 'FK to staff_role table',
  `employee_start_date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `staff`
--

INSERT INTO `staff` (`staff_id`, `full_name`, `team_id`, `role_id`, `employee_start_date`) VALUES
(7, 'Omar Admin', 2, 1, NULL),
(8, 'Youssef Triage', 1, 2, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `staff_role`
--

CREATE TABLE `staff_role` (
  `role_id` int(11) NOT NULL,
  `role_name` varchar(100) NOT NULL COMMENT 'e.g., HEAD, SENIOR, MEMBER'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `staff_role`
--

INSERT INTO `staff_role` (`role_id`, `role_name`) VALUES
(1, 'HEAD'),
(4, 'JUNIOR'),
(3, 'MEMBER'),
(2, 'SENIOR');

-- --------------------------------------------------------

--
-- Table structure for table `team`
--

CREATE TABLE `team` (
  `team_id` int(11) NOT NULL,
  `team_name` varchar(100) NOT NULL COMMENT 'e.g., TRIAGE, ADMIN, SUPPORT, FINANCE'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `team`
--

INSERT INTO `team` (`team_id`, `team_name`) VALUES
(2, 'ADMIN'),
(4, 'FINANCE'),
(3, 'SUPPORT'),
(1, 'TRIAGE');

-- --------------------------------------------------------

--
-- Table structure for table `triage`
--

CREATE TABLE `triage` (
  `triage_id` int(11) NOT NULL,
  `report_id` int(11) NOT NULL,
  `reviewer_id` int(11) DEFAULT NULL COMMENT 'FK to staff.staff_id',
  `status` enum('pending','in_review','approved','rejected','duplicate','needs_info') DEFAULT 'pending',
  `severity_assessed` enum('informational','low','medium','high','critical') DEFAULT NULL,
  `cvss_score_assessed` decimal(3,1) DEFAULT NULL,
  `summary` text DEFAULT NULL,
  `recommendation` text DEFAULT NULL,
  `triaged_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `triage`
--

INSERT INTO `triage` (`triage_id`, `report_id`, `reviewer_id`, `status`, `severity_assessed`, `cvss_score_assessed`, `summary`, `recommendation`, `triaged_at`, `updated_at`) VALUES
(1, 2, 8, 'approved', 'high', NULL, 'Confirmed. Valid high-severity XSS. Passing to dev team.', NULL, '2025-10-24 13:49:53', '2025-11-05 12:26:50'),
(2, 2, 8, 'approved', 'medium', NULL, 'Validated. User can access other invoices. Good find.', NULL, '2025-10-24 13:49:53', '2025-10-24 13:49:53'),
(3, 3, 8, 'in_review', 'critical', NULL, 'Attempting to reproduce RCE. Pausing for now.', NULL, '2025-10-24 13:49:53', '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `user_id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL COMMENT 'User login and contact email',
  `password_hash` varchar(255) NOT NULL COMMENT 'Hashed password for authentication',
  `user_type` enum('RESEARCHER','ORGANIZATION_MEMBER','STAFF') NOT NULL COMMENT 'Discriminator for user subtypes',
  `account_status` enum('active','suspended','banned','pending_verification') DEFAULT 'pending_verification',
  `email_verified` tinyint(1) DEFAULT 0,
  `two_factor_enabled` tinyint(1) DEFAULT 0,
  `last_login_at` datetime DEFAULT NULL,
  `last_password_change` datetime DEFAULT current_timestamp() COMMENT 'Security: Tracks last password update',
  `ip_last_login` varchar(45) DEFAULT NULL,
  `preferred_language` varchar(10) DEFAULT 'en',
  `notification_preferences` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'JSON type for structured settings' CHECK (json_valid(`notification_preferences`)),
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`user_id`, `email`, `password_hash`, `user_type`, `account_status`, `email_verified`, `two_factor_enabled`, `last_login_at`, `last_password_change`, `ip_last_login`, `preferred_language`, `notification_preferences`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'another.email@example.com', '1253', '', 'suspended', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-24 13:49:52', '2025-10-31 14:59:22', NULL),
(2, 'sara.sec@email.com', 'hashed_password_abc', 'RESEARCHER', 'active', 1, 0, NULL, '2025-10-24 13:49:52', NULL, 'en', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:52', NULL),
(3, 'khaled.hunter@email.com', 'hashed_password_def', 'RESEARCHER', 'pending_verification', 0, 0, NULL, '2025-10-24 13:49:52', NULL, 'en', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:52', NULL),
(4, 'fatma.manager@niletech.com', 'hashed_password_456', 'ORGANIZATION_MEMBER', 'active', 1, 1, NULL, '2025-10-24 13:49:52', NULL, 'en', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:52', NULL),
(5, 'mona.cto@cartona.com', 'hashed_password_ghi', 'ORGANIZATION_MEMBER', 'active', 1, 1, NULL, '2025-10-24 13:49:52', NULL, 'en', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:52', NULL),
(6, 'hassan.dev@swvl.com', 'hashed_password_jkl', 'ORGANIZATION_MEMBER', 'active', 1, 0, NULL, '2025-10-24 13:49:52', NULL, 'en', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:52', NULL),
(7, 'omar.admin@cypher.com', 'hashed_password_789', 'STAFF', 'active', 1, 1, NULL, '2025-10-24 13:49:52', NULL, 'en', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:52', NULL),
(8, 'youssef.triage@cypher.com', 'hashed_password_mno', 'STAFF', 'active', 1, 1, NULL, '2025-10-24 13:49:52', NULL, 'en', NULL, '2025-10-24 13:49:52', '2025-10-24 13:49:52', NULL),
(10, 'hacker.one@example.com', 'abc123def456hash', 'RESEARCHER', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-31 14:56:13', '2025-10-31 14:56:13', NULL),
(13, 'aalmon.email@example.com', '1253333', 'STAFF', 'suspended', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 12:20:21', '2025-11-05 12:20:57', NULL),
(14, 'ali@cartona.com', 'momo_ghi', 'ORGANIZATION_MEMBER', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 12:48:17', '2025-11-05 12:48:17', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `user_profile_verification`
--

CREATE TABLE `user_profile_verification` (
  `verification_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `identity_type` enum('national_id','passport','driver_license','business_license','other') NOT NULL,
  `identity_number` varchar(255) DEFAULT NULL COMMENT 'Security: Must be ENCRYPTED by the application',
  `identity_file` varchar(255) DEFAULT NULL,
  `selfie_file` varchar(255) DEFAULT NULL,
  `verification_status` enum('pending','under_review','verified','rejected') DEFAULT 'pending',
  `submitted_at` datetime DEFAULT current_timestamp(),
  `verified_at` datetime DEFAULT NULL,
  `reviewer_id` int(11) DEFAULT NULL COMMENT 'FK to staff.staff_id',
  `notes` text DEFAULT NULL,
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_profile_verification`
--

INSERT INTO `user_profile_verification` (`verification_id`, `user_id`, `identity_type`, `identity_number`, `identity_file`, `selfie_file`, `verification_status`, `submitted_at`, `verified_at`, `reviewer_id`, `notes`, `updated_at`) VALUES
(1, 1, 'national_id', 'ENCRYPTED_ID_DATA_1', 'uploads/kyc/1/nid.jpg', NULL, 'verified', '2025-10-24 13:49:53', NULL, 7, NULL, '2025-10-24 13:49:53'),
(2, 2, 'passport', 'ENCRYPTED_ID_DATA_2', 'uploads/kyc/2/passport.jpg', NULL, 'verified', '2025-10-24 13:49:53', NULL, 7, NULL, '2025-10-24 13:49:53'),
(3, 3, 'national_id', 'ENCRYPTED_ID_DATA_3', 'uploads/kyc/3/nid.jpg', NULL, 'pending', '2025-10-24 13:49:53', NULL, NULL, NULL, '2025-10-24 13:49:53');

-- --------------------------------------------------------

--
-- Table structure for table `vulnerability_report`
--

CREATE TABLE `vulnerability_report` (
  `report_id` int(11) NOT NULL,
  `researcher_id` int(11) NOT NULL COMMENT 'FK to researcher.researcher_id',
  `program_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `steps_to_reproduce` text NOT NULL,
  `expected_behavior` text DEFAULT NULL,
  `actual_behavior` text DEFAULT NULL,
  `impact` text DEFAULT NULL,
  `severity` enum('informational','low','medium','high','critical') DEFAULT 'medium',
  `cvss_score` decimal(3,1) DEFAULT NULL,
  `cve_id` varchar(50) DEFAULT NULL,
  `affected_assets` text DEFAULT NULL,
  `exploit_code` text DEFAULT NULL,
  `status` enum('submitted','triaged','duplicate','informative','resolved','rejected','in_progress','rewarded','closed') DEFAULT 'submitted',
  `resolution_summary` text DEFAULT NULL,
  `resolved_by` int(11) DEFAULT NULL COMMENT 'FK to staff.staff_id',
  `reward_id` int(11) DEFAULT NULL,
  `submitted_at` datetime DEFAULT current_timestamp(),
  `resolved_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_public` tinyint(1) DEFAULT 0,
  `disclosure_date` datetime DEFAULT NULL,
  `visibility` enum('private','public','program_only') DEFAULT 'private'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `vulnerability_report`
--

INSERT INTO `vulnerability_report` (`report_id`, `researcher_id`, `program_id`, `title`, `description`, `steps_to_reproduce`, `expected_behavior`, `actual_behavior`, `impact`, `severity`, `cvss_score`, `cve_id`, `affected_assets`, `exploit_code`, `status`, `resolution_summary`, `resolved_by`, `reward_id`, `submitted_at`, `resolved_at`, `updated_at`, `is_public`, `disclosure_date`, `visibility`) VALUES
(1, 1, 1, 'Stored XSS on User Profile Page', 'A user\'s full name is not sanitized, leading to a stored XSS.', '1. Go to profile settings...\n2. Set name to <script>alert(1)</script>\n3. View profile.', NULL, NULL, 'Account takeover via session cookie theft.', 'high', NULL, NULL, NULL, NULL, 'resolved', NULL, NULL, NULL, '2025-10-24 13:49:53', '2025-10-20 10:00:00', '2025-10-24 13:49:53', 0, NULL, 'private'),
(2, 2, 1, 'IDOR to View Other User Invoices', 'The /invoice/[id] endpoint does not check user ownership.', '1. Log in as user A...\n2. Go to /invoice/123 (your invoice)\n3. Change ID to /invoice/124 (another user\'s invoice)', NULL, NULL, 'Access to other users\' PII and financial data.', 'medium', NULL, NULL, NULL, NULL, 'triaged', NULL, NULL, NULL, '2025-10-24 13:49:53', NULL, '2025-10-24 13:49:53', 0, NULL, 'private'),
(3, 1, 1, 'Cross-Site Scripting (XSS) on User Profile Page', 'A stored XSS vulnerability exists on the user profile page, allowing an attacker to inject malicious scripts.', '1. Go to Profile Settings.\n2. In the \'Full Name\' field, enter: <script>alert(\'XSS\')</script>\n3. Save profile.\n4. Visit your public profile page. The alert box will execute.', 'The user input should be sanitized and rendered as plain text.', 'The script is executed by the browser.', 'An attacker can steal session cookies, redirect users to malicious websites, or deface the profile page.', 'high', 8.8, NULL, 'https://example.com/profile/hacker_one', '<script>alert(\'XSS\')</script>', 'submitted', NULL, NULL, NULL, '2025-10-24 13:49:53', NULL, '2025-11-05 13:45:46', 0, NULL, 'private'),
(7, 1, 1, 'Cross-Site Scripting (XSS) on User Profile Page', 'A stored XSS vulnerability exists on the user profile page, allowing an attacker to inject malicious scripts.', '1. Go to Profile Settings.\n2. In the \'Full Name\' field, enter: <script>alert(\'XSS\')</script>\n3. Save profile.\n4. Visit your public profile page. The alert box will execute.', 'The user input should be sanitized and rendered as plain text.', 'The script is executed by the browser.', 'An attacker can steal session cookies, redirect users to malicious websites, or deface the profile page.', 'high', 8.8, NULL, 'https://example.com/profile/hacker_one', '<script>alert(\'XSS\')</script>', 'submitted', NULL, NULL, NULL, '2025-11-05 11:51:54', NULL, '2025-11-05 11:51:54', 0, NULL, 'private');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `attachment`
--
ALTER TABLE `attachment`
  ADD PRIMARY KEY (`attachment_id`),
  ADD KEY `idx_uploader_id` (`uploader_id`);

--
-- Indexes for table `audit_log`
--
ALTER TABLE `audit_log`
  ADD PRIMARY KEY (`log_id`),
  ADD KEY `idx_actor_id` (`actor_id`),
  ADD KEY `idx_target_table_id` (`target_table`,`target_id`);

--
-- Indexes for table `bounty`
--
ALTER TABLE `bounty`
  ADD PRIMARY KEY (`bounty_id`),
  ADD KEY `idx_report_id` (`report_id`),
  ADD KEY `idx_researcher_id` (`researcher_id`),
  ADD KEY `idx_program_id` (`program_id`),
  ADD KEY `idx_triage_id` (`triage_id`),
  ADD KEY `idx_negotiation_id` (`negotiation_id`),
  ADD KEY `idx_organization_id` (`organization_id`),
  ADD KEY `fk_bounty_issued_by` (`issued_by`);

--
-- Indexes for table `disclosure_request`
--
ALTER TABLE `disclosure_request`
  ADD PRIMARY KEY (`request_id`),
  ADD KEY `idx_report_id` (`report_id`),
  ADD KEY `idx_requested_by` (`requested_by_user_id`);

--
-- Indexes for table `negotiation`
--
ALTER TABLE `negotiation`
  ADD PRIMARY KEY (`negotiation_id`),
  ADD KEY `fk_negotiation_researcher` (`researcher_id`),
  ADD KEY `fk_negotiation_owner` (`program_owner_id`),
  ADD KEY `idx_program_id` (`program_id`),
  ADD KEY `idx_report_id` (`report_id`);

--
-- Indexes for table `negotiation_offer`
--
ALTER TABLE `negotiation_offer`
  ADD PRIMARY KEY (`offer_id`),
  ADD KEY `idx_negotiation_id` (`negotiation_id`),
  ADD KEY `idx_sender_id` (`sender_id`);

--
-- Indexes for table `negotiation_offer_item`
--
ALTER TABLE `negotiation_offer_item`
  ADD PRIMARY KEY (`item_id`),
  ADD KEY `idx_offer_id` (`offer_id`);

--
-- Indexes for table `organization`
--
ALTER TABLE `organization`
  ADD PRIMARY KEY (`organization_id`),
  ADD KEY `idx_owner_user` (`owner_user_id`),
  ADD KEY `idx_name` (`name`);

--
-- Indexes for table `organization_contact`
--
ALTER TABLE `organization_contact`
  ADD PRIMARY KEY (`contact_id`),
  ADD KEY `idx_org_id` (`organization_id`);

--
-- Indexes for table `organization_member`
--
ALTER TABLE `organization_member`
  ADD PRIMARY KEY (`organization_member_id`),
  ADD KEY `idx_organization_id` (`organization_id`);

--
-- Indexes for table `organization_social_media`
--
ALTER TABLE `organization_social_media`
  ADD PRIMARY KEY (`social_id`),
  ADD KEY `idx_org_id` (`organization_id`);

--
-- Indexes for table `payment_method`
--
ALTER TABLE `payment_method`
  ADD PRIMARY KEY (`method_id`),
  ADD UNIQUE KEY `method_name` (`method_name`);

--
-- Indexes for table `payment_payout`
--
ALTER TABLE `payment_payout`
  ADD PRIMARY KEY (`payout_id`),
  ADD KEY `idx_bounty_id` (`bounty_id`),
  ADD KEY `idx_researcher_id` (`researcher_id`),
  ADD KEY `idx_organization_id` (`organization_id`),
  ADD KEY `idx_initiated_by` (`initiated_by`),
  ADD KEY `idx_verified_by` (`verified_by`),
  ADD KEY `fk_payout_method` (`method_id`);

--
-- Indexes for table `program`
--
ALTER TABLE `program`
  ADD PRIMARY KEY (`program_id`),
  ADD UNIQUE KEY `program_slug` (`program_slug`),
  ADD KEY `idx_owner_id` (`owner_id`),
  ADD KEY `idx_organization_id` (`organization_id`);

--
-- Indexes for table `program_invitation`
--
ALTER TABLE `program_invitation`
  ADD PRIMARY KEY (`invitation_id`),
  ADD KEY `idx_program_id` (`program_id`),
  ADD KEY `idx_researcher_id` (`researcher_id`),
  ADD KEY `idx_invited_by` (`invited_by_staff_id`);

--
-- Indexes for table `program_scope_asset`
--
ALTER TABLE `program_scope_asset`
  ADD PRIMARY KEY (`asset_id`),
  ADD KEY `idx_program_id` (`program_id`);

--
-- Indexes for table `report_collaborator`
--
ALTER TABLE `report_collaborator`
  ADD PRIMARY KEY (`report_id`,`researcher_id`),
  ADD KEY `fk_collaborator_researcher` (`researcher_id`);

--
-- Indexes for table `report_comment`
--
ALTER TABLE `report_comment`
  ADD PRIMARY KEY (`comment_id`),
  ADD KEY `idx_report_id` (`report_id`),
  ADD KEY `idx_user_id` (`user_id`);

--
-- Indexes for table `reputation_transaction`
--
ALTER TABLE `reputation_transaction`
  ADD PRIMARY KEY (`transaction_id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_source_report_id` (`source_report_id`),
  ADD KEY `idx_source_program_id` (`source_program_id`);

--
-- Indexes for table `researcher`
--
ALTER TABLE `researcher`
  ADD PRIMARY KEY (`researcher_id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD KEY `fk_researcher_payment_method` (`method_id`);

--
-- Indexes for table `staff`
--
ALTER TABLE `staff`
  ADD PRIMARY KEY (`staff_id`),
  ADD KEY `fk_staff_team` (`team_id`),
  ADD KEY `fk_staff_role` (`role_id`);

--
-- Indexes for table `staff_role`
--
ALTER TABLE `staff_role`
  ADD PRIMARY KEY (`role_id`),
  ADD UNIQUE KEY `role_name` (`role_name`);

--
-- Indexes for table `team`
--
ALTER TABLE `team`
  ADD PRIMARY KEY (`team_id`),
  ADD UNIQUE KEY `team_name` (`team_name`);

--
-- Indexes for table `triage`
--
ALTER TABLE `triage`
  ADD PRIMARY KEY (`triage_id`),
  ADD KEY `idx_report_id` (`report_id`),
  ADD KEY `idx_reviewer_id` (`reviewer_id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_user_type` (`user_type`);

--
-- Indexes for table `user_profile_verification`
--
ALTER TABLE `user_profile_verification`
  ADD PRIMARY KEY (`verification_id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_reviewer_id` (`reviewer_id`);

--
-- Indexes for table `vulnerability_report`
--
ALTER TABLE `vulnerability_report`
  ADD PRIMARY KEY (`report_id`),
  ADD KEY `idx_program` (`program_id`),
  ADD KEY `idx_researcher` (`researcher_id`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `fk_report_resolver` (`resolved_by`),
  ADD KEY `idx_program_status` (`program_id`,`status`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `attachment`
--
ALTER TABLE `attachment`
  MODIFY `attachment_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `audit_log`
--
ALTER TABLE `audit_log`
  MODIFY `log_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `bounty`
--
ALTER TABLE `bounty`
  MODIFY `bounty_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `disclosure_request`
--
ALTER TABLE `disclosure_request`
  MODIFY `request_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `negotiation`
--
ALTER TABLE `negotiation`
  MODIFY `negotiation_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `negotiation_offer`
--
ALTER TABLE `negotiation_offer`
  MODIFY `offer_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `negotiation_offer_item`
--
ALTER TABLE `negotiation_offer_item`
  MODIFY `item_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `organization`
--
ALTER TABLE `organization`
  MODIFY `organization_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `organization_contact`
--
ALTER TABLE `organization_contact`
  MODIFY `contact_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `organization_social_media`
--
ALTER TABLE `organization_social_media`
  MODIFY `social_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `payment_method`
--
ALTER TABLE `payment_method`
  MODIFY `method_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `payment_payout`
--
ALTER TABLE `payment_payout`
  MODIFY `payout_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `program`
--
ALTER TABLE `program`
  MODIFY `program_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `program_invitation`
--
ALTER TABLE `program_invitation`
  MODIFY `invitation_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `program_scope_asset`
--
ALTER TABLE `program_scope_asset`
  MODIFY `asset_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `report_comment`
--
ALTER TABLE `report_comment`
  MODIFY `comment_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `reputation_transaction`
--
ALTER TABLE `reputation_transaction`
  MODIFY `transaction_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `staff_role`
--
ALTER TABLE `staff_role`
  MODIFY `role_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `team`
--
ALTER TABLE `team`
  MODIFY `team_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `triage`
--
ALTER TABLE `triage`
  MODIFY `triage_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `user_profile_verification`
--
ALTER TABLE `user_profile_verification`
  MODIFY `verification_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `vulnerability_report`
--
ALTER TABLE `vulnerability_report`
  MODIFY `report_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `attachment`
--
ALTER TABLE `attachment`
  ADD CONSTRAINT `fk_attachment_uploader` FOREIGN KEY (`uploader_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `audit_log`
--
ALTER TABLE `audit_log`
  ADD CONSTRAINT `fk_audit_actor` FOREIGN KEY (`actor_id`) REFERENCES `user` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `bounty`
--
ALTER TABLE `bounty`
  ADD CONSTRAINT `fk_bounty_issued_by` FOREIGN KEY (`issued_by`) REFERENCES `staff` (`staff_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_bounty_negotiation` FOREIGN KEY (`negotiation_id`) REFERENCES `negotiation` (`negotiation_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_bounty_organization` FOREIGN KEY (`organization_id`) REFERENCES `organization` (`organization_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_bounty_program` FOREIGN KEY (`program_id`) REFERENCES `program` (`program_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_bounty_report` FOREIGN KEY (`report_id`) REFERENCES `vulnerability_report` (`report_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_bounty_researcher` FOREIGN KEY (`researcher_id`) REFERENCES `researcher` (`researcher_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_bounty_triage` FOREIGN KEY (`triage_id`) REFERENCES `triage` (`triage_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `disclosure_request`
--
ALTER TABLE `disclosure_request`
  ADD CONSTRAINT `fk_disclosure_report` FOREIGN KEY (`report_id`) REFERENCES `vulnerability_report` (`report_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_disclosure_user` FOREIGN KEY (`requested_by_user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `negotiation`
--
ALTER TABLE `negotiation`
  ADD CONSTRAINT `fk_negotiation_owner` FOREIGN KEY (`program_owner_id`) REFERENCES `organization_member` (`organization_member_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_negotiation_program` FOREIGN KEY (`program_id`) REFERENCES `program` (`program_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_negotiation_report` FOREIGN KEY (`report_id`) REFERENCES `vulnerability_report` (`report_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_negotiation_researcher` FOREIGN KEY (`researcher_id`) REFERENCES `researcher` (`researcher_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `negotiation_offer`
--
ALTER TABLE `negotiation_offer`
  ADD CONSTRAINT `fk_offer_negotiation` FOREIGN KEY (`negotiation_id`) REFERENCES `negotiation` (`negotiation_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_offer_sender` FOREIGN KEY (`sender_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `negotiation_offer_item`
--
ALTER TABLE `negotiation_offer_item`
  ADD CONSTRAINT `fk_item_offer` FOREIGN KEY (`offer_id`) REFERENCES `negotiation_offer` (`offer_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `organization`
--
ALTER TABLE `organization`
  ADD CONSTRAINT `fk_organization_owner` FOREIGN KEY (`owner_user_id`) REFERENCES `organization_member` (`organization_member_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `organization_contact`
--
ALTER TABLE `organization_contact`
  ADD CONSTRAINT `fk_contact_organization` FOREIGN KEY (`organization_id`) REFERENCES `organization` (`organization_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `organization_member`
--
ALTER TABLE `organization_member`
  ADD CONSTRAINT `fk_org_member_organization` FOREIGN KEY (`organization_id`) REFERENCES `organization` (`organization_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_org_member_user` FOREIGN KEY (`organization_member_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `organization_social_media`
--
ALTER TABLE `organization_social_media`
  ADD CONSTRAINT `fk_social_organization` FOREIGN KEY (`organization_id`) REFERENCES `organization` (`organization_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `payment_payout`
--
ALTER TABLE `payment_payout`
  ADD CONSTRAINT `fk_payout_bounty` FOREIGN KEY (`bounty_id`) REFERENCES `bounty` (`bounty_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_payout_initiated_by` FOREIGN KEY (`initiated_by`) REFERENCES `staff` (`staff_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_payout_method` FOREIGN KEY (`method_id`) REFERENCES `payment_method` (`method_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_payout_organization` FOREIGN KEY (`organization_id`) REFERENCES `organization` (`organization_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_payout_researcher` FOREIGN KEY (`researcher_id`) REFERENCES `researcher` (`researcher_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_payout_verified_by` FOREIGN KEY (`verified_by`) REFERENCES `staff` (`staff_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `program`
--
ALTER TABLE `program`
  ADD CONSTRAINT `fk_program_organization` FOREIGN KEY (`organization_id`) REFERENCES `organization` (`organization_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_program_owner` FOREIGN KEY (`owner_id`) REFERENCES `organization_member` (`organization_member_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `program_invitation`
--
ALTER TABLE `program_invitation`
  ADD CONSTRAINT `fk_invite_program` FOREIGN KEY (`program_id`) REFERENCES `program` (`program_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_invite_researcher` FOREIGN KEY (`researcher_id`) REFERENCES `researcher` (`researcher_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_invite_staff` FOREIGN KEY (`invited_by_staff_id`) REFERENCES `staff` (`staff_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `program_scope_asset`
--
ALTER TABLE `program_scope_asset`
  ADD CONSTRAINT `fk_scope_program` FOREIGN KEY (`program_id`) REFERENCES `program` (`program_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `report_collaborator`
--
ALTER TABLE `report_collaborator`
  ADD CONSTRAINT `fk_collaborator_report` FOREIGN KEY (`report_id`) REFERENCES `vulnerability_report` (`report_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_collaborator_researcher` FOREIGN KEY (`researcher_id`) REFERENCES `researcher` (`researcher_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `report_comment`
--
ALTER TABLE `report_comment`
  ADD CONSTRAINT `fk_comment_report` FOREIGN KEY (`report_id`) REFERENCES `vulnerability_report` (`report_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_comment_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `reputation_transaction`
--
ALTER TABLE `reputation_transaction`
  ADD CONSTRAINT `fk_reputation_program` FOREIGN KEY (`source_program_id`) REFERENCES `program` (`program_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_reputation_report` FOREIGN KEY (`source_report_id`) REFERENCES `vulnerability_report` (`report_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_reputation_user` FOREIGN KEY (`user_id`) REFERENCES `researcher` (`researcher_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `researcher`
--
ALTER TABLE `researcher`
  ADD CONSTRAINT `fk_researcher_payment_method` FOREIGN KEY (`method_id`) REFERENCES `payment_method` (`method_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_researcher_user` FOREIGN KEY (`researcher_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `staff`
--
ALTER TABLE `staff`
  ADD CONSTRAINT `fk_staff_role` FOREIGN KEY (`role_id`) REFERENCES `staff_role` (`role_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_staff_team` FOREIGN KEY (`team_id`) REFERENCES `team` (`team_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_staff_user` FOREIGN KEY (`staff_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `triage`
--
ALTER TABLE `triage`
  ADD CONSTRAINT `fk_triage_report` FOREIGN KEY (`report_id`) REFERENCES `vulnerability_report` (`report_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_triage_reviewer` FOREIGN KEY (`reviewer_id`) REFERENCES `staff` (`staff_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `user_profile_verification`
--
ALTER TABLE `user_profile_verification`
  ADD CONSTRAINT `fk_verification_reviewer` FOREIGN KEY (`reviewer_id`) REFERENCES `staff` (`staff_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_verification_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `vulnerability_report`
--
ALTER TABLE `vulnerability_report`
  ADD CONSTRAINT `fk_report_program` FOREIGN KEY (`program_id`) REFERENCES `program` (`program_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_report_researcher` FOREIGN KEY (`researcher_id`) REFERENCES `researcher` (`researcher_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_report_resolver` FOREIGN KEY (`resolved_by`) REFERENCES `staff` (`staff_id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

START TRANSACTION;

--
-- Batch 1: Insert data into new Lookup Tables
-- (These have no dependencies)
--

INSERT INTO team (team_id, team_name) VALUES
(1, 'TRIAGE'),
(2, 'ADMIN'),
(3, 'SUPPORT'),
(4, 'FINANCE');

INSERT INTO staff_role (role_id, role_name) VALUES
(1, 'HEAD'),
(2, 'SENIOR'),
(3, 'MEMBER'),
(4, 'JUNIOR');

INSERT INTO payment_method (method_id, method_name, type) VALUES
(1, 'PayPal', 'ONLINE'),
(2, 'Bank Transfer (EGP)', 'BANK'),
(3, 'Wise', 'ONLINE'),
(4, 'Crypto (USDC)', 'CRYPTO'),
(5, 'Bank Transfer (USD)', 'BANK');

--
-- Batch 2: Insert 8 User records (Supertype)
-- (3 Researchers, 3 Org Members, 2 Staff)
--

INSERT INTO user (user_id, email, password_hash, user_type, account_status, email_verified, two_factor_enabled) VALUES
(1, 'ahmed.hacker@email.com', 'hashed_password_123', 'RESEARCHER', 'active', 1, 1),
(2, 'sara.sec@email.com', 'hashed_password_abc', 'RESEARCHER', 'active', 1, 0),
(3, 'khaled.hunter@email.com', 'hashed_password_def', 'RESEARCHER', 'pending_verification', 0, 0),
(4, 'fatma.manager@niletech.com', 'hashed_password_456', 'ORGANIZATION_MEMBER', 'active', 1, 1),
(5, 'mona.cto@cartona.com', 'hashed_password_ghi', 'ORGANIZATION_MEMBER', 'active', 1, 1),
(6, 'hassan.dev@swvl.com', 'hashed_password_jkl', 'ORGANIZATION_MEMBER', 'active', 1, 0),
(7, 'omar.admin@cypher.com', 'hashed_password_789', 'STAFF', 'active', 1, 1),
(8, 'youssef.triage@cypher.com', 'hashed_password_mno', 'STAFF', 'active', 1, 1);

--
-- Batch 3: Insert Organization records
-- (owner_user_id is set to NULL temporarily to avoid circular dependency)
--

INSERT INTO organization (organization_id, owner_user_id, name, legal_name, industry, description, website_url, country) VALUES
(1, NULL, 'NileTech Solutions', 'NileTech S.A.E', 'Fintech', 'Digital payments provider for Egypt.', 'https://niletech.com', 'Egypt'),
(2, NULL, 'Cartona', 'Cartona S.A.E', 'E-commerce', 'B2B E-commerce marketplace.', 'https://cartona.com', 'Egypt'),
(3, NULL, 'Swvl', 'Swvl Inc.', 'Transport', 'Mass transit and shared mobility solutions.', 'https://swvl.com', 'Egypt');

INSERT INTO organization_contact (organization_id, contact_type, value, contact_person) VALUES
(1, 'security_email', 'security@niletech.com', 'Fatma Ali'),
(1, 'phone', '+20111222333', 'Support'),
(2, 'security_email', 'security@cartona.com', 'Mona Helmy'),
(3, 'security_email', 'security@swvl.com', 'Hassan Ibrahim');

INSERT INTO organization_social_media (organization_id, platform_name, url) VALUES
(1, 'LinkedIn', 'https://linkedin.com/company/niletech'),
(2, 'Twitter', 'https://twitter.com/cartona'),
(3, 'LinkedIn', 'https://linkedin.com/company/swvl');

--
-- Batch 4: Insert User Subtype records
-- (Links users to their roles and orgs)
--

INSERT INTO researcher (researcher_id, username, full_name, country, reputation_score, method_id, is_verified_researcher) VALUES
(1, 'ahmed_hacker', 'Ahmed Mostafa', 'Egypt', 150, 1, 1),
(2, 'sara_sec', 'Sara Lutfi', 'Egypt', 75, 2, 1),
(3, 'khaled_hunter', 'Khaled Ibrahim', 'Egypt', 0, 1, 0);

INSERT INTO organization_member (organization_member_id, organization_id, full_name, job_title) VALUES
(4, 1, 'Fatma Ali', 'Security Manager'),
(5, 2, 'Mona Helmy', 'CTO'),
(6, 3, 'Hassan Ibrahim', 'DevOps Lead');

INSERT INTO staff (staff_id, full_name, team_id, role_id) VALUES
(7, 'Omar Admin', 2, 1),
(8, 'Youssef Triage', 1, 2);

--
-- Batch 5: Update Organization Owners
-- (Completes the circular dependency)
--

UPDATE organization SET owner_user_id = 4 WHERE organization_id = 1;
UPDATE organization SET owner_user_id = 5 WHERE organization_id = 2;
UPDATE organization SET owner_user_id = 6 WHERE organization_id = 3;

--
-- Batch 6: Insert Programs and related scope/invitations
--

INSERT INTO program (program_id, organization_id, owner_id, program_name, program_slug, description, policy, status, visibility, min_reward, max_reward) VALUES
(1, 1, 4, 'NileTech Main VDP', 'niletech-vdp', 'Our main bug bounty program for all public assets.', 'Please report bugs responsibly.', 'active', 'public', 100.00, 5000.00),
(2, 2, 5, 'Cartona Private Program', 'cartona-private', 'Our private program for top researchers to test new features.', 'Do not disclose findings.', 'active', 'invite_only', 200.00, 10000.00),
(3, 3, 6, 'Swvl Public VDP', 'swvl-vdp', 'Help keep our riders safe. Report bugs in our apps and APIs.', 'Do not test live systems with user data.', 'active', 'public', 50.00, 2000.00);

INSERT INTO program_scope_asset (program_id, asset_type, identifier, is_in_scope) VALUES
(1, 'URL', '*.niletech.com', 1),
(1, 'URL', 'staging.niletech.com', 0),
(2, 'URL', 'api.cartona.com', 1),
(2, 'ANDROID_APP', 'com.cartona.app', 1),
(3, 'URL', '*.swvl.com', 1),
(3, 'IOS_APP', 'com.swvl.ios', 1);

INSERT INTO program_invitation (program_id, researcher_id, invited_by_staff_id, status) VALUES
(2, 1, 7, 'pending'),
(2, 2, 7, 'accepted');

--
-- Batch 7: Insert 5 Vulnerability Reports
--

INSERT INTO vulnerability_report (report_id, researcher_id, program_id, title, description, steps_to_reproduce, impact, severity, status, resolved_at) VALUES
(1, 1, 1, 'Stored XSS on User Profile Page', 'A user''s full name is not sanitized, leading to a stored XSS.', '1. Go to profile settings...\n2. Set name to <script>alert(1)</script>\n3. View profile.', 'Account takeover via session cookie theft.', 'high', 'resolved', '2025-10-20 10:00:00'),
(2, 2, 1, 'IDOR to View Other User Invoices', 'The /invoice/[id] endpoint does not check user ownership.', '1. Log in as user A...\n2. Go to /invoice/123 (your invoice)\n3. Change ID to /invoice/124 (another user''s invoice)', 'Access to other users'' PII and financial data.', 'medium', 'triaged', NULL),
(3, 1, 2, 'RCE via Image Upload (ImageTragick)', 'The private API for image uploads uses a vulnerable library.', '1. Get invite to Program 2...\n2. Upload malicious .png file...\n3. Observe shell execution.', 'Full server compromise.', 'critical', 'in_progress', NULL),
(4, 3, 3, 'CSRF on "Add to Cart" Function', 'No anti-CSRF token on the "add_to_cart" endpoint.', '1. Create HTML page with auto-submitting form...\n2. Host on evil.com\n3. Trick user to visit.', 'User can be forced to add items to their cart.', 'low', 'submitted', NULL),
(5, 2, 3, 'Open Redirect on Login Page', 'The redirect_url parameter is not validated.', '1. Go to /login?redirect_url=http://evil.com...\n2. Log in.\n3. User is redirected to evil.com', 'Phishing.', 'low', 'duplicate', '2025-10-24 09:00:00');

--
-- Batch 8: Report Details (Triage, Comments, Collaborators)
--

INSERT INTO triage (report_id, reviewer_id, status, severity_assessed, summary) VALUES
(1, 8, 'approved', 'high', 'Confirmed. Valid high-severity XSS. Passing to dev team.'),
(2, 8, 'approved', 'medium', 'Validated. User can access other invoices. Good find.'),
(3, 8, 'in_review', 'critical', 'Attempting to reproduce RCE. Pausing for now.'),
(4, 8, 'pending', NULL, 'New report, in queue.'),
(5, 8, 'duplicate', 'low', 'This is a duplicate of report #10.');

INSERT INTO report_comment (report_id, user_id, comment_text, is_internal) VALUES
(1, 8, 'Great find! We have confirmed this and are working on a fix.', 0),
(1, 1, 'Thank you! Looking forward to the bounty.', 0),
(1, 4, 'Fix has been deployed. Resolving report.', 1),
(2, 8, 'Validated. Passing to the team.', 0),
(3, 1, 'Please let me know if you need more details for the RCE.', 0),
(3, 5, 'Our team is reviewing this with high priority. Please stand by.', 0),
(5, 2, 'Is this a duplicate? I could not find the original.', 0),
(5, 8, 'Hi Sara, yes this was reported last week. Closing as Duplicate.', 0);

INSERT INTO report_collaborator (report_id, researcher_id, role, bounty_split_percent) VALUES
(1, 1, 'owner', 100.00),
(2, 2, 'owner', 100.00),
(3, 1, 'owner', 70.00),
(3, 2, 'collaborator', 30.00),
(4, 3, 'owner', 100.00),
(5, 2, 'owner', 100.00);

--
-- Batch 9: Financial Flow (Negotiation, Bounty, Payout)
--

-- Flow 1: Simple Bounty for Report 1
INSERT INTO bounty (report_id, researcher_id, program_id, organization_id, bounty_amount, bonus_amount, currency, payment_status, issued_by) VALUES
(1, 1, 1, 1, 1000.00, 100.00, 'EGP', 'approved', 7);

INSERT INTO payment_payout (bounty_id, researcher_id, organization_id, amount, currency, method_id, payment_status, initiated_by, verified_by) VALUES
(1, 1, 1, 1100.00, 'EGP', 2, 'completed', 7, 7);

-- Flow 2: Negotiation for Report 3
INSERT INTO negotiation (negotiation_id, report_id, researcher_id, program_owner_id, program_id, status) VALUES
(1, 3, 1, 5, 2, 'in_progress');

-- Offer 1 (Researcher)
INSERT INTO negotiation_offer (offer_id, negotiation_id, sender_id, role, message, is_counter_offer) VALUES
(1, 1, 1, 'researcher', 'For a Critical RCE, I request $10,000 and access to test the staging environment.', 0);

INSERT INTO negotiation_offer_item (offer_id, item_type, value_numeric, value_text, currency) VALUES
(1, 'BOUNTY', 10000.00, NULL, 'EGP'),
(1, 'SCOPE_ACCESS', NULL, 'Full access to staging.cartona.com', NULL);

-- Offer 2 (Org Member Counter)
INSERT INTO negotiation_offer (offer_id, negotiation_id, sender_id, role, message, is_counter_offer) VALUES
(2, 1, 5, 'program_owner', 'This is a high price. We can offer $7,000. We cannot offer staging access at this time.', 1);

INSERT INTO negotiation_offer_item (offer_id, item_type, value_numeric, value_text, currency) VALUES
(2, 'BOUNTY', 7000.00, NULL, 'EGP');

--
-- Batch 10: Logging & Utility Data
--

INSERT INTO reputation_transaction (user_id, points, reason, source_report_id, source_program_id) VALUES
(1, 50, 'Valid high-severity report', 1, 1),
(2, 25, 'Valid medium-severity report', 2, 1),
(1, 10, 'Helpful comment on Report 3', 3, 2),
(2, 0, 'Collaborator on Critical Report', 3, 2),
(2, -5, 'Submitted duplicate report', 5, 3);

INSERT INTO attachment (uploader_id, linked_entity, entity_id, filename, file_path, mime_type, file_size_kb, is_sensitive) VALUES
(1, 'report', 1, 'xss_proof.png', 'uploads/1/xss_proof.png', 'image/png', 230.5, 1),
(2, 'report', 2, 'idor_video.mov', 'uploads/2/idor_video.mov', 'video/quicktime', 12040.0, 1),
(1, 'report', 3, 'rce_poc.txt', 'uploads/3/rce_poc.txt', 'text/plain', 2.5, 1);

INSERT INTO audit_log (actor_id, action_type, target_table, target_id, metadata, ip_address) VALUES
(1, 'user_login', 'user', 1, '{"browser": "Chrome"}', '197.45.33.101'),
(1, 'submit_report', 'vulnerability_report', 1, '{"program_id": 1}', '197.45.33.101'),
(8, 'triage_report', 'triage', 1, '{"new_status": "approved"}', '156.200.1.10'),
(7, 'issue_bounty', 'bounty', 1, '{"amount": 1000}', '156.200.1.5'),
(2, 'submit_report', 'vulnerability_report', 5, '{"program_id": 3}', '102.50.60.70');

INSERT INTO user_profile_verification (user_id, identity_type, identity_number, identity_file, verification_status, reviewer_id) VALUES
(1, 'national_id', 'ENCRYPTED_ID_DATA_1', 'uploads/kyc/1/nid.jpg', 'verified', 7),
(2, 'passport', 'ENCRYPTED_ID_DATA_2', 'uploads/kyc/2/passport.jpg', 'verified', 7),
(3, 'national_id', 'ENCRYPTED_ID_DATA_3', 'uploads/kyc/3/nid.jpg', 'pending', NULL);


COMMIT;