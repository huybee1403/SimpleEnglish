-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 26, 2025 at 04:20 PM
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
-- Database: `test`
--

-- --------------------------------------------------------

--
-- Table structure for table `attendance`
--

CREATE TABLE `attendance` (
  `id` int(11) NOT NULL,
  `session_id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `status` enum('present','absent','late','excused') DEFAULT 'absent',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `attendance`
--

INSERT INTO `attendance` (`id`, `session_id`, `student_id`, `status`, `created_at`) VALUES
(54, 74, 3, 'present', '2025-12-01 12:53:47'),
(55, 74, 4, 'absent', '2025-12-01 12:53:47'),
(56, 74, 5, 'present', '2025-12-01 12:53:47'),
(57, 74, 6, 'present', '2025-12-01 12:53:47'),
(58, 76, 3, 'present', '2025-12-05 12:49:15'),
(59, 76, 4, 'present', '2025-12-05 12:49:15'),
(60, 76, 5, 'present', '2025-12-05 12:49:15'),
(61, 76, 6, 'present', '2025-12-05 12:49:15'),
(65, 4, 3, 'present', '2025-12-06 15:00:56'),
(66, 4, 4, 'present', '2025-12-06 15:00:56'),
(67, 4, 5, 'present', '2025-12-06 15:00:56'),
(68, 4, 6, 'present', '2025-12-06 15:00:56'),
(69, 77, 3, 'present', '2025-12-08 15:21:27'),
(70, 77, 4, 'present', '2025-12-08 15:21:27'),
(71, 77, 5, 'present', '2025-12-08 15:21:27'),
(72, 77, 6, 'present', '2025-12-08 15:21:27'),
(76, 80, 3, 'present', '2025-12-15 13:35:39'),
(77, 80, 4, 'present', '2025-12-15 13:35:39'),
(78, 80, 5, 'present', '2025-12-15 13:35:39'),
(79, 80, 6, 'present', '2025-12-15 13:35:39'),
(80, 83, 3, 'present', '2025-12-22 12:35:21'),
(81, 83, 4, 'present', '2025-12-22 12:35:21'),
(82, 83, 5, 'present', '2025-12-22 12:35:21'),
(83, 83, 6, 'present', '2025-12-22 12:35:21');

-- --------------------------------------------------------

--
-- Table structure for table `class_sessions`
--

CREATE TABLE `class_sessions` (
  `id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `session_date` date NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `is_makeup` tinyint(1) DEFAULT 0,
  `is_canceled` tinyint(1) DEFAULT 0,
  `substitute_teacher_id` int(11) DEFAULT NULL,
  `teaching_code` varchar(10) DEFAULT NULL,
  `code_expiry` datetime DEFAULT NULL,
  `confirmed` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `class_sessions`
--

INSERT INTO `class_sessions` (`id`, `class_id`, `session_date`, `start_time`, `end_time`, `topic`, `is_makeup`, `is_canceled`, `substitute_teacher_id`, `teaching_code`, `code_expiry`, `confirmed`) VALUES
(1, 1, '2025-11-29', '07:30:00', '10:30:00', 'Buổi nghỉ ngày 29-11-2025', 0, 1, NULL, NULL, NULL, 0),
(2, 1, '2025-12-02', '07:30:00', '10:30:00', 'Buổi 2', 0, 0, NULL, NULL, NULL, 0),
(3, 1, '2025-12-04', '07:30:00', '10:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(4, 1, '2025-12-06', '07:30:00', '10:30:00', 'Buổi 4', 0, 0, NULL, '654928', '2025-12-06 22:30:00', 1),
(5, 1, '2025-12-09', '07:30:00', '10:30:00', 'Buổi nghỉ ngày 09-12-2025', 0, 1, NULL, NULL, NULL, 0),
(6, 1, '2025-12-11', '07:30:00', '10:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(7, 1, '2025-12-13', '07:30:00', '10:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(8, 1, '2025-12-16', '07:30:00', '10:30:00', 'Buổi 8', 0, 0, NULL, NULL, NULL, 0),
(9, 1, '2025-12-18', '07:30:00', '10:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(10, 1, '2025-12-20', '07:30:00', '10:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(11, 1, '2025-12-23', '07:30:00', '10:30:00', 'Buổi 11', 0, 0, NULL, NULL, NULL, 0),
(12, 1, '2025-12-25', '07:30:00', '10:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(13, 1, '2025-12-27', '07:30:00', '10:30:00', 'Buổi 13', 0, 0, NULL, NULL, NULL, 0),
(14, 1, '2025-12-30', '07:30:00', '10:30:00', 'Buổi 14', 0, 0, NULL, NULL, NULL, 0),
(15, 1, '2026-01-01', '07:30:00', '10:30:00', 'Buổi 15', 0, 0, NULL, NULL, NULL, 0),
(16, 1, '2026-01-03', '07:30:00', '10:30:00', 'Buổi 16', 0, 0, NULL, NULL, NULL, 0),
(17, 1, '2026-01-06', '07:30:00', '10:30:00', 'Buổi 17', 0, 0, NULL, NULL, NULL, 0),
(18, 1, '2026-01-08', '07:30:00', '10:30:00', 'Buổi 18', 0, 0, NULL, NULL, NULL, 0),
(19, 1, '2026-01-10', '07:30:00', '10:30:00', 'Buổi 19', 0, 0, NULL, NULL, NULL, 0),
(20, 1, '2026-01-13', '07:30:00', '10:30:00', 'Buổi 20', 0, 0, NULL, NULL, NULL, 0),
(21, 1, '2026-01-15', '07:30:00', '10:30:00', 'Buổi 21', 0, 0, NULL, NULL, NULL, 0),
(22, 1, '2026-01-17', '07:30:00', '10:30:00', 'Buổi 22', 0, 0, NULL, NULL, NULL, 0),
(23, 1, '2026-01-20', '07:30:00', '10:30:00', 'Buổi 23', 0, 0, NULL, NULL, NULL, 0),
(24, 1, '2026-01-22', '07:30:00', '10:30:00', 'Buổi 24', 0, 0, NULL, NULL, NULL, 0),
(25, 2, '2025-12-01', '07:30:00', '10:30:00', 'Buổi 1', 0, 0, NULL, NULL, NULL, 0),
(26, 2, '2025-12-03', '07:30:00', '10:30:00', 'Buổi 2', 0, 0, NULL, NULL, NULL, 0),
(27, 2, '2025-12-05', '07:30:00', '10:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(28, 2, '2025-12-08', '07:30:00', '10:30:00', 'Buổi 4', 0, 0, NULL, NULL, NULL, 0),
(29, 2, '2025-12-10', '07:30:00', '10:30:00', 'Buổi 5', 0, 0, NULL, NULL, NULL, 0),
(30, 2, '2025-12-12', '07:30:00', '10:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(31, 2, '2025-12-15', '07:30:00', '10:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(32, 2, '2025-12-17', '07:30:00', '10:30:00', 'Buổi 8', 0, 0, NULL, NULL, NULL, 0),
(33, 2, '2025-12-19', '07:30:00', '10:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(34, 2, '2025-12-22', '07:30:00', '10:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(35, 2, '2025-12-24', '07:30:00', '10:30:00', 'Buổi 11', 0, 0, NULL, NULL, NULL, 0),
(36, 2, '2025-12-26', '07:30:00', '10:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(37, 2, '2025-12-29', '07:30:00', '10:30:00', 'Buổi 13', 0, 0, NULL, NULL, NULL, 0),
(38, 2, '2025-12-31', '07:30:00', '10:30:00', 'Buổi 14', 0, 0, NULL, NULL, NULL, 0),
(39, 2, '2026-01-02', '07:30:00', '10:30:00', 'Buổi 15', 0, 0, NULL, NULL, NULL, 0),
(40, 2, '2026-01-05', '07:30:00', '10:30:00', 'Buổi 16', 0, 0, NULL, NULL, NULL, 0),
(41, 2, '2026-01-07', '07:30:00', '10:30:00', 'Buổi 17', 0, 0, NULL, NULL, NULL, 0),
(42, 2, '2026-01-09', '07:30:00', '10:30:00', 'Buổi 18', 0, 0, NULL, NULL, NULL, 0),
(43, 2, '2026-01-12', '07:30:00', '10:30:00', 'Buổi 19', 0, 0, NULL, NULL, NULL, 0),
(44, 2, '2026-01-14', '07:30:00', '10:30:00', 'Buổi 20', 0, 0, NULL, NULL, NULL, 0),
(45, 2, '2026-01-16', '07:30:00', '10:30:00', 'Buổi 21', 0, 0, NULL, NULL, NULL, 0),
(46, 2, '2026-01-19', '07:30:00', '10:30:00', 'Buổi 22', 0, 0, NULL, NULL, NULL, 0),
(47, 2, '2026-01-21', '07:30:00', '10:30:00', 'Buổi 23', 0, 0, NULL, NULL, NULL, 0),
(48, 2, '2026-01-23', '07:30:00', '10:30:00', 'Buổi 24', 0, 0, NULL, NULL, NULL, 0),
(49, 3, '2025-12-01', '07:30:00', '10:30:00', 'Buổi 1', 0, 0, NULL, NULL, NULL, 0),
(50, 3, '2025-12-03', '07:30:00', '10:30:00', 'Buổi 2', 0, 0, NULL, NULL, NULL, 0),
(51, 3, '2025-12-05', '07:30:00', '10:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(52, 3, '2025-12-08', '07:30:00', '10:30:00', 'Buổi 4', 0, 0, NULL, NULL, NULL, 0),
(53, 3, '2025-12-10', '07:30:00', '10:30:00', 'Buổi 5', 0, 0, NULL, NULL, NULL, 0),
(54, 3, '2025-12-12', '07:30:00', '10:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(55, 3, '2025-12-15', '07:30:00', '10:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(56, 3, '2025-12-17', '07:30:00', '10:30:00', 'Buổi 8', 0, 0, NULL, NULL, NULL, 0),
(57, 3, '2025-12-19', '07:30:00', '10:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(58, 3, '2025-12-22', '07:30:00', '10:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(59, 3, '2025-12-24', '07:30:00', '10:30:00', 'Buổi 11', 0, 0, NULL, NULL, NULL, 0),
(60, 3, '2025-12-26', '07:30:00', '10:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(61, 3, '2025-12-29', '07:30:00', '10:30:00', 'Buổi 13', 0, 0, NULL, NULL, NULL, 0),
(62, 3, '2025-12-31', '07:30:00', '10:30:00', 'Buổi 14', 0, 0, NULL, NULL, NULL, 0),
(63, 3, '2026-01-02', '07:30:00', '10:30:00', 'Buổi 15', 0, 0, NULL, NULL, NULL, 0),
(64, 3, '2026-01-05', '07:30:00', '10:30:00', 'Buổi 16', 0, 0, NULL, NULL, NULL, 0),
(65, 3, '2026-01-07', '07:30:00', '10:30:00', 'Buổi 17', 0, 0, NULL, NULL, NULL, 0),
(66, 3, '2026-01-09', '07:30:00', '10:30:00', 'Buổi 18', 0, 0, NULL, NULL, NULL, 0),
(67, 3, '2026-01-12', '07:30:00', '10:30:00', 'Buổi 19', 0, 0, NULL, NULL, NULL, 0),
(68, 3, '2026-01-14', '07:30:00', '10:30:00', 'Buổi 20', 0, 0, NULL, NULL, NULL, 0),
(69, 3, '2026-01-16', '07:30:00', '10:30:00', 'Buổi 21', 0, 0, NULL, NULL, NULL, 0),
(70, 3, '2026-01-19', '07:30:00', '10:30:00', 'Buổi 22', 0, 0, NULL, NULL, NULL, 0),
(71, 3, '2026-01-21', '07:30:00', '10:30:00', 'Buổi 23', 0, 0, NULL, NULL, NULL, 0),
(72, 3, '2026-01-23', '07:30:00', '10:30:00', 'Buổi 24', 0, 0, NULL, NULL, NULL, 0),
(73, 4, '2025-11-28', '19:30:00', '22:30:00', 'Buổi nghỉ ngày 28-11-2025', 0, 1, NULL, NULL, NULL, 0),
(74, 4, '2025-12-01', '19:30:00', '22:30:00', 'Buổi 2', 0, 0, NULL, '446687', '2025-12-01 22:30:00', 1),
(75, 4, '2025-12-03', '19:30:00', '22:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(76, 4, '2025-12-05', '19:30:00', '22:30:00', 'Buổi 4', 0, 0, NULL, '288719', '2025-12-05 22:30:00', 1),
(77, 4, '2025-12-08', '19:30:00', '22:30:00', 'Buổi 5', 0, 0, NULL, '851280', '2025-12-08 22:30:00', 1),
(78, 4, '2025-12-10', '19:30:00', '22:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(79, 4, '2025-12-12', '19:30:00', '22:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(80, 4, '2025-12-15', '19:30:00', '22:30:00', 'Buổi 8', 0, 0, NULL, '711375', '2025-12-15 22:30:00', 1),
(81, 4, '2025-12-17', '19:30:00', '22:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(82, 4, '2025-12-19', '19:30:00', '22:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(83, 4, '2025-12-22', '19:30:00', '22:30:00', 'Buổi 11', 0, 0, NULL, '913066', '2025-12-22 22:30:00', 1),
(84, 4, '2025-12-24', '19:30:00', '22:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(85, 5, '2025-12-01', '10:30:00', '13:30:00', 'Buổi 1', 0, 0, NULL, NULL, NULL, 0),
(86, 5, '2025-12-03', '10:30:00', '13:30:00', 'Buổi 2', 0, 0, NULL, NULL, NULL, 0),
(87, 5, '2025-12-05', '10:30:00', '13:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(88, 5, '2025-12-08', '10:30:00', '13:30:00', 'Buổi 4', 0, 0, NULL, NULL, NULL, 0),
(89, 5, '2025-12-10', '10:30:00', '13:30:00', 'Buổi 5', 0, 0, NULL, NULL, NULL, 0),
(90, 5, '2025-12-12', '10:30:00', '13:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(91, 5, '2025-12-15', '10:30:00', '13:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(92, 5, '2025-12-17', '10:30:00', '13:30:00', 'Buổi 8', 0, 0, NULL, NULL, NULL, 0),
(93, 5, '2025-12-19', '10:30:00', '13:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(94, 5, '2025-12-22', '10:30:00', '13:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(95, 5, '2025-12-24', '10:30:00', '13:30:00', 'Buổi 11', 0, 0, NULL, NULL, NULL, 0),
(96, 5, '2025-12-26', '10:30:00', '13:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(97, 5, '2025-12-29', '10:30:00', '13:30:00', 'Buổi 13', 0, 0, NULL, NULL, NULL, 0),
(98, 5, '2025-12-31', '10:30:00', '13:30:00', 'Buổi 14', 0, 0, NULL, NULL, NULL, 0),
(99, 5, '2026-01-02', '10:30:00', '13:30:00', 'Buổi 15', 0, 0, NULL, NULL, NULL, 0),
(100, 5, '2026-01-05', '10:30:00', '13:30:00', 'Buổi 16', 0, 0, NULL, NULL, NULL, 0),
(101, 5, '2026-01-07', '10:30:00', '13:30:00', 'Buổi 17', 0, 0, NULL, NULL, NULL, 0),
(102, 5, '2026-01-09', '10:30:00', '13:30:00', 'Buổi 18', 0, 0, NULL, NULL, NULL, 0),
(103, 5, '2026-01-12', '10:30:00', '13:30:00', 'Buổi 19', 0, 0, NULL, NULL, NULL, 0),
(104, 5, '2026-01-14', '10:30:00', '13:30:00', 'Buổi 20', 0, 0, NULL, NULL, NULL, 0),
(105, 5, '2026-01-16', '10:30:00', '13:30:00', 'Buổi 21', 0, 0, NULL, NULL, NULL, 0),
(106, 5, '2026-01-19', '10:30:00', '13:30:00', 'Buổi 22', 0, 0, NULL, NULL, NULL, 0),
(107, 5, '2026-01-21', '10:30:00', '13:30:00', 'Buổi 23', 0, 0, NULL, NULL, NULL, 0),
(108, 5, '2026-01-23', '10:30:00', '13:30:00', 'Buổi 24', 0, 0, NULL, NULL, NULL, 0),
(139, 4, '2025-11-29', '13:30:00', '16:30:00', 'Buổi học bù ngày 29-11-2025', 1, 0, 2, NULL, NULL, 0),
(140, 1, '2025-11-30', '07:30:00', '10:30:00', 'Buổi học bù ngày 30-11-2025', 1, 0, 24, NULL, NULL, 0),
(141, 1, '2025-12-10', '13:30:00', '16:30:00', 'Buổi học bù ngày 10-12-2025', 1, 0, 2, NULL, NULL, 0),
(142, 7, '2025-12-17', '07:30:00', '10:30:00', 'Buổi 1', 0, 0, NULL, NULL, NULL, 0),
(143, 7, '2025-12-19', '07:30:00', '10:30:00', 'Buổi 2', 0, 0, NULL, NULL, NULL, 0),
(144, 7, '2025-12-22', '07:30:00', '10:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(145, 7, '2025-12-24', '07:30:00', '10:30:00', 'Buổi 4', 0, 0, NULL, NULL, NULL, 0),
(146, 7, '2025-12-26', '07:30:00', '10:30:00', 'Buổi 5', 0, 0, NULL, NULL, NULL, 0),
(147, 7, '2025-12-29', '07:30:00', '10:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(148, 7, '2025-12-31', '07:30:00', '10:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(149, 7, '2026-01-02', '07:30:00', '10:30:00', 'Buổi 8', 0, 0, NULL, NULL, NULL, 0),
(150, 7, '2026-01-05', '07:30:00', '10:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(151, 7, '2026-01-07', '07:30:00', '10:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(152, 7, '2026-01-09', '07:30:00', '10:30:00', 'Buổi 11', 0, 0, NULL, NULL, NULL, 0),
(153, 7, '2026-01-12', '07:30:00', '10:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(154, 7, '2026-01-14', '07:30:00', '10:30:00', 'Buổi 13', 0, 0, NULL, NULL, NULL, 0),
(155, 7, '2026-01-16', '07:30:00', '10:30:00', 'Buổi 14', 0, 0, NULL, NULL, NULL, 0),
(156, 7, '2026-01-19', '07:30:00', '10:30:00', 'Buổi 15', 0, 0, NULL, NULL, NULL, 0),
(157, 7, '2026-01-21', '07:30:00', '10:30:00', 'Buổi 16', 0, 0, NULL, NULL, NULL, 0),
(158, 7, '2026-01-23', '07:30:00', '10:30:00', 'Buổi 17', 0, 0, NULL, NULL, NULL, 0),
(159, 7, '2026-01-26', '07:30:00', '10:30:00', 'Buổi 18', 0, 0, NULL, NULL, NULL, 0),
(160, 7, '2026-01-28', '07:30:00', '10:30:00', 'Buổi 19', 0, 0, NULL, NULL, NULL, 0),
(161, 7, '2026-01-30', '07:30:00', '10:30:00', 'Buổi 20', 0, 0, NULL, NULL, NULL, 0),
(162, 7, '2026-02-02', '07:30:00', '10:30:00', 'Buổi 21', 0, 0, NULL, NULL, NULL, 0),
(163, 7, '2026-02-04', '07:30:00', '10:30:00', 'Buổi 22', 0, 0, NULL, NULL, NULL, 0),
(164, 7, '2026-02-06', '07:30:00', '10:30:00', 'Buổi 23', 0, 0, NULL, NULL, NULL, 0),
(165, 7, '2026-02-09', '07:30:00', '10:30:00', 'Buổi 24', 0, 0, NULL, NULL, NULL, 0),
(166, 8, '2025-12-17', '10:30:00', '13:30:00', 'Buổi 1', 0, 0, NULL, NULL, NULL, 0),
(167, 8, '2025-12-19', '10:30:00', '13:30:00', 'Buổi 2', 0, 0, NULL, NULL, NULL, 0),
(168, 8, '2025-12-22', '10:30:00', '13:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(169, 8, '2025-12-24', '10:30:00', '13:30:00', 'Buổi 4', 0, 0, NULL, NULL, NULL, 0),
(170, 8, '2025-12-26', '10:30:00', '13:30:00', 'Buổi 5', 0, 0, NULL, NULL, NULL, 0),
(171, 8, '2025-12-29', '10:30:00', '13:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(172, 8, '2025-12-31', '10:30:00', '13:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(173, 8, '2026-01-02', '10:30:00', '13:30:00', 'Buổi 8', 0, 0, NULL, NULL, NULL, 0),
(174, 8, '2026-01-05', '10:30:00', '13:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(175, 8, '2026-01-07', '10:30:00', '13:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(176, 8, '2026-01-09', '10:30:00', '13:30:00', 'Buổi 11', 0, 0, NULL, NULL, NULL, 0),
(177, 8, '2026-01-12', '10:30:00', '13:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(178, 8, '2026-01-14', '10:30:00', '13:30:00', 'Buổi 13', 0, 0, NULL, NULL, NULL, 0),
(179, 8, '2026-01-16', '10:30:00', '13:30:00', 'Buổi 14', 0, 0, NULL, NULL, NULL, 0),
(180, 8, '2026-01-19', '10:30:00', '13:30:00', 'Buổi 15', 0, 0, NULL, NULL, NULL, 0),
(181, 8, '2026-01-21', '10:30:00', '13:30:00', 'Buổi 16', 0, 0, NULL, NULL, NULL, 0),
(182, 8, '2026-01-23', '10:30:00', '13:30:00', 'Buổi 17', 0, 0, NULL, NULL, NULL, 0),
(183, 8, '2026-01-26', '10:30:00', '13:30:00', 'Buổi 18', 0, 0, NULL, NULL, NULL, 0),
(184, 8, '2026-01-28', '10:30:00', '13:30:00', 'Buổi 19', 0, 0, NULL, NULL, NULL, 0),
(185, 8, '2026-01-30', '10:30:00', '13:30:00', 'Buổi 20', 0, 0, NULL, NULL, NULL, 0),
(186, 8, '2026-02-02', '10:30:00', '13:30:00', 'Buổi 21', 0, 0, NULL, NULL, NULL, 0),
(187, 8, '2026-02-04', '10:30:00', '13:30:00', 'Buổi 22', 0, 0, NULL, NULL, NULL, 0),
(188, 8, '2026-02-06', '10:30:00', '13:30:00', 'Buổi 23', 0, 0, NULL, NULL, NULL, 0),
(189, 8, '2026-02-09', '10:30:00', '13:30:00', 'Buổi 24', 0, 0, NULL, NULL, NULL, 0),
(190, 9, '2025-12-17', '13:30:00', '16:30:00', 'Buổi 1', 0, 0, NULL, NULL, NULL, 0),
(191, 9, '2025-12-19', '13:30:00', '16:30:00', 'Buổi 2', 0, 0, NULL, NULL, NULL, 0),
(192, 9, '2025-12-22', '13:30:00', '16:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(193, 9, '2025-12-24', '13:30:00', '16:30:00', 'Buổi 4', 0, 0, NULL, NULL, NULL, 0),
(194, 9, '2025-12-26', '13:30:00', '16:30:00', 'Buổi 5', 0, 0, NULL, NULL, NULL, 0),
(195, 9, '2025-12-29', '13:30:00', '16:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(196, 9, '2025-12-31', '13:30:00', '16:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(197, 9, '2026-01-02', '13:30:00', '16:30:00', 'Buổi 8', 0, 0, NULL, NULL, NULL, 0),
(198, 9, '2026-01-05', '13:30:00', '16:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(199, 9, '2026-01-07', '13:30:00', '16:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(200, 9, '2026-01-09', '13:30:00', '16:30:00', 'Buổi 11', 0, 0, NULL, NULL, NULL, 0),
(201, 9, '2026-01-12', '13:30:00', '16:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(202, 9, '2026-01-14', '13:30:00', '16:30:00', 'Buổi 13', 0, 0, NULL, NULL, NULL, 0),
(203, 9, '2026-01-16', '13:30:00', '16:30:00', 'Buổi 14', 0, 0, NULL, NULL, NULL, 0),
(204, 9, '2026-01-19', '13:30:00', '16:30:00', 'Buổi 15', 0, 0, NULL, NULL, NULL, 0),
(205, 9, '2026-01-21', '13:30:00', '16:30:00', 'Buổi 16', 0, 0, NULL, NULL, NULL, 0),
(206, 9, '2026-01-23', '13:30:00', '16:30:00', 'Buổi 17', 0, 0, NULL, NULL, NULL, 0),
(207, 9, '2026-01-26', '13:30:00', '16:30:00', 'Buổi 18', 0, 0, NULL, NULL, NULL, 0),
(208, 9, '2026-01-28', '13:30:00', '16:30:00', 'Buổi 19', 0, 0, NULL, NULL, NULL, 0),
(209, 9, '2026-01-30', '13:30:00', '16:30:00', 'Buổi 20', 0, 0, NULL, NULL, NULL, 0),
(210, 9, '2026-02-02', '13:30:00', '16:30:00', 'Buổi 21', 0, 0, NULL, NULL, NULL, 0),
(211, 9, '2026-02-04', '13:30:00', '16:30:00', 'Buổi 22', 0, 0, NULL, NULL, NULL, 0),
(212, 9, '2026-02-06', '13:30:00', '16:30:00', 'Buổi 23', 0, 0, NULL, NULL, NULL, 0),
(213, 9, '2026-02-09', '13:30:00', '16:30:00', 'Buổi 24', 0, 0, NULL, NULL, NULL, 0),
(214, 10, '2025-12-17', '10:30:00', '13:30:00', 'Buổi 1', 0, 0, NULL, NULL, NULL, 0),
(215, 10, '2025-12-19', '10:30:00', '13:30:00', 'Buổi 2', 0, 0, NULL, NULL, NULL, 0),
(216, 10, '2025-12-22', '10:30:00', '13:30:00', 'Buổi 3', 0, 0, NULL, NULL, NULL, 0),
(217, 10, '2025-12-24', '10:30:00', '13:30:00', 'Buổi 4', 0, 0, NULL, NULL, NULL, 0),
(218, 10, '2025-12-26', '10:30:00', '13:30:00', 'Buổi 5', 0, 0, NULL, NULL, NULL, 0),
(219, 10, '2025-12-29', '10:30:00', '13:30:00', 'Buổi 6', 0, 0, NULL, NULL, NULL, 0),
(220, 10, '2025-12-31', '10:30:00', '13:30:00', 'Buổi 7', 0, 0, NULL, NULL, NULL, 0),
(221, 10, '2026-01-02', '10:30:00', '13:30:00', 'Buổi 8', 0, 0, NULL, NULL, NULL, 0),
(222, 10, '2026-01-05', '10:30:00', '13:30:00', 'Buổi 9', 0, 0, NULL, NULL, NULL, 0),
(223, 10, '2026-01-07', '10:30:00', '13:30:00', 'Buổi 10', 0, 0, NULL, NULL, NULL, 0),
(224, 10, '2026-01-09', '10:30:00', '13:30:00', 'Buổi 11', 0, 0, NULL, NULL, NULL, 0),
(225, 10, '2026-01-12', '10:30:00', '13:30:00', 'Buổi 12', 0, 0, NULL, NULL, NULL, 0),
(226, 10, '2026-01-14', '10:30:00', '13:30:00', 'Buổi 13', 0, 0, NULL, NULL, NULL, 0),
(227, 10, '2026-01-16', '10:30:00', '13:30:00', 'Buổi 14', 0, 0, NULL, NULL, NULL, 0),
(228, 10, '2026-01-19', '10:30:00', '13:30:00', 'Buổi 15', 0, 0, NULL, NULL, NULL, 0),
(229, 10, '2026-01-21', '10:30:00', '13:30:00', 'Buổi 16', 0, 0, NULL, NULL, NULL, 0),
(230, 10, '2026-01-23', '10:30:00', '13:30:00', 'Buổi 17', 0, 0, NULL, NULL, NULL, 0),
(231, 10, '2026-01-26', '07:30:00', '10:30:00', 'Buổi 18', 0, 0, NULL, NULL, NULL, 0),
(232, 10, '2026-01-28', '07:30:00', '10:30:00', 'Buổi 19', 0, 0, NULL, NULL, NULL, 0),
(233, 10, '2026-01-30', '07:30:00', '10:30:00', 'Buổi 20', 0, 0, NULL, NULL, NULL, 0),
(234, 10, '2026-02-02', '07:30:00', '10:30:00', 'Buổi 21', 0, 0, NULL, NULL, NULL, 0),
(235, 10, '2026-02-04', '07:30:00', '10:30:00', 'Buổi 22', 0, 0, NULL, NULL, NULL, 0),
(236, 10, '2026-02-06', '07:30:00', '10:30:00', 'Buổi 23', 0, 0, NULL, NULL, NULL, 0),
(237, 10, '2026-02-09', '07:30:00', '10:30:00', 'Buổi 24', 0, 0, NULL, NULL, NULL, 0);

-- --------------------------------------------------------

--
-- Table structure for table `course_classes`
--

CREATE TABLE `course_classes` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `duration` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `start_time` time NOT NULL,
  `end_time` time DEFAULT NULL,
  `status` enum('ongoing','completed','canceled') DEFAULT 'ongoing',
  `days_of_week` varchar(255) DEFAULT NULL,
  `number_of_sessions_per_week` int(11) DEFAULT 3,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `course_classes`
--

INSERT INTO `course_classes` (`id`, `name`, `description`, `duration`, `teacher_id`, `start_date`, `end_date`, `start_time`, `end_time`, `status`, `days_of_week`, `number_of_sessions_per_week`, `created_at`, `updated_at`) VALUES
(1, 'JAVA CODE BE 2025', 'Test Lớp 1', 8, 2, '2025-11-29', '2026-01-22', '07:30:00', '10:30:00', 'ongoing', '3,5,7', 3, '2025-11-27 18:42:15', '2025-11-27 18:42:15'),
(2, 'ReactJS 2025', 'aaaaaa', 8, 2, '2025-11-29', '2026-01-23', '07:30:00', '10:30:00', 'ongoing', '2,4,6', 3, '2025-11-27 18:42:45', '2025-11-27 18:42:45'),
(3, 'SE 101_Tesst_02', 'Test Lớp', 8, 7, '2025-11-29', '2026-01-23', '07:30:00', '10:30:00', 'ongoing', '2,4,6', 3, '2025-11-27 18:44:30', '2025-11-27 18:44:30'),
(4, 'ReactJs 2025 - Test - 1', 'aaaaaaa', 4, 2, '2025-11-28', '2025-12-24', '19:30:00', '22:30:00', 'completed', '2,4,6', 3, '2025-11-28 12:21:56', '2025-12-26 15:00:32'),
(5, 'NextJS 2025', 'aaaaa', 8, 2, '2025-11-30', '2026-01-23', '10:30:00', '13:30:00', 'ongoing', '2,4,6', 3, '2025-11-28 13:07:37', '2025-11-28 13:07:37'),
(7, 'NextJS 2025_Test', 'aaaaaaaa', 8, 24, '2025-12-16', '2026-02-09', '07:30:00', '10:30:00', 'ongoing', '2,4,6', 3, '2025-12-14 17:08:07', '2025-12-14 17:08:07'),
(8, 'NextJS 2025_Test_2', 'aaaaaaaa', 8, 24, '2025-12-15', '2026-02-09', '10:30:00', '13:30:00', 'ongoing', '2,4,6', 3, '2025-12-14 17:08:24', '2025-12-15 14:08:24'),
(9, 'NextJS 2025_Test', 'aaaaaaaa', 8, 24, '2025-12-16', '2026-02-09', '13:30:00', '16:30:00', 'ongoing', '2,4,6', 3, '2025-12-14 17:10:44', '2025-12-14 17:10:44'),
(10, 'SE 101_Tesst_02', 'aaaaaa', 8, 7, '2025-12-16', '2026-02-09', '10:30:00', '13:30:00', 'ongoing', '2,4,6', 3, '2025-12-14 18:00:13', '2025-12-14 18:00:13');

-- --------------------------------------------------------

--
-- Table structure for table `enrollments`
--

CREATE TABLE `enrollments` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `enrollment_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `enrollments`
--

INSERT INTO `enrollments` (`id`, `student_id`, `class_id`, `enrollment_date`) VALUES
(1, 3, 1, '2025-11-27 18:43:09'),
(2, 4, 1, '2025-11-27 18:43:09'),
(3, 5, 1, '2025-11-27 18:43:09'),
(4, 6, 1, '2025-11-27 18:43:09'),
(5, 3, 2, '2025-11-27 18:43:15'),
(6, 4, 2, '2025-11-27 18:43:15'),
(7, 5, 2, '2025-11-27 18:43:15'),
(8, 6, 2, '2025-11-27 18:43:15'),
(9, 3, 3, '2025-11-27 18:44:41'),
(10, 4, 3, '2025-11-27 18:44:41'),
(11, 5, 3, '2025-11-27 18:44:41'),
(12, 6, 3, '2025-11-27 18:44:41'),
(13, 3, 4, '2025-11-28 12:22:14'),
(14, 4, 4, '2025-11-28 12:22:14'),
(15, 5, 4, '2025-11-28 12:22:14'),
(16, 6, 4, '2025-11-28 12:22:14'),
(21, 3, 5, '2025-12-14 15:25:53'),
(22, 4, 5, '2025-12-14 15:25:53'),
(23, 5, 5, '2025-12-14 15:25:53'),
(24, 6, 5, '2025-12-14 15:25:53'),
(25, 3, 8, '2025-12-14 17:44:36'),
(26, 4, 8, '2025-12-14 17:44:36'),
(27, 5, 8, '2025-12-14 17:44:36'),
(28, 6, 8, '2025-12-14 17:44:36');

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `type` enum('class_created','salary_released','today_class') NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `related_id` int(11) DEFAULT NULL,
  `notify_date` date DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `type`, `title`, `message`, `related_id`, `notify_date`, `is_read`, `created_at`) VALUES
(1, 1, 'class_created', '📢 Lớp Học Mới Được Tạo', 'Lớp \"NextJS 2025_Test\" đã được tạo và phân công giáo viên.', 9, NULL, 1, '2025-12-14 17:10:44'),
(2, 24, 'class_created', '🎓 Bạn Được Phân Công Lớp Học Mới', 'Bạn đã được phân công giảng dạy lớp \"NextJS 2025_Test\".', 9, NULL, 0, '2025-12-14 17:10:44'),
(3, 1, 'class_created', '📢 Lớp Học Mới Được Tạo', 'Lớp \"SE 101_Tesst_02\" đã được tạo và phân công giáo viên.', 10, NULL, 1, '2025-12-14 18:00:13'),
(4, 7, 'class_created', '🎓 Bạn Được Phân Công Lớp Học Mới', 'Bạn đã được phân công giảng dạy lớp \"SE 101_Tesst_02\".', 10, NULL, 0, '2025-12-14 18:00:13'),
(5, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 12/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-14 18:01:56'),
(6, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 12/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-14 18:01:56'),
(7, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 12/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-14 18:01:56'),
(8, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 12/2025.', NULL, NULL, 1, '2025-12-14 18:01:56'),
(29, 2, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"ReactJS 2025\".', 31, NULL, 1, '2025-12-14 19:05:14'),
(30, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 31, NULL, 1, '2025-12-14 19:05:14'),
(31, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 31, NULL, 0, '2025-12-14 19:05:14'),
(32, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 31, NULL, 0, '2025-12-14 19:05:14'),
(33, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 31, NULL, 0, '2025-12-14 19:05:14'),
(34, 7, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"SE 101_Tesst_02\".', 55, NULL, 0, '2025-12-14 19:05:14'),
(35, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 55, NULL, 1, '2025-12-14 19:05:14'),
(36, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 55, NULL, 0, '2025-12-14 19:05:14'),
(37, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 55, NULL, 0, '2025-12-14 19:05:14'),
(38, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 55, NULL, 0, '2025-12-14 19:05:14'),
(39, 2, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"ReactJs 2025 - Test - 1\".', 80, NULL, 1, '2025-12-14 19:05:14'),
(40, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJs 2025 - Test - 1\".', 80, NULL, 1, '2025-12-14 19:05:14'),
(41, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJs 2025 - Test - 1\".', 80, NULL, 0, '2025-12-14 19:05:14'),
(42, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJs 2025 - Test - 1\".', 80, NULL, 0, '2025-12-14 19:05:14'),
(43, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJs 2025 - Test - 1\".', 80, NULL, 0, '2025-12-14 19:05:14'),
(44, 2, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025\".', 91, NULL, 1, '2025-12-14 19:05:14'),
(45, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 91, NULL, 1, '2025-12-14 19:05:14'),
(46, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 91, NULL, 0, '2025-12-14 19:05:14'),
(47, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 91, NULL, 0, '2025-12-14 19:05:14'),
(48, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 91, NULL, 0, '2025-12-14 19:05:14'),
(49, 1, 'today_class', '📊 Lịch Học Hôm Nay', 'Hôm nay có 4 buổi học diễn ra.', NULL, NULL, 1, '2025-12-14 19:05:14'),
(50, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 11/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-15 15:14:46'),
(51, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 11/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-15 15:14:46'),
(52, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 11/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-15 15:14:46'),
(53, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 11/2025.', NULL, NULL, 1, '2025-12-15 15:14:46'),
(54, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 10/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-15 15:36:09'),
(55, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 10/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-15 15:36:09'),
(56, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 10/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-15 15:36:09'),
(57, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 10/2025.', NULL, NULL, 1, '2025-12-15 15:36:09'),
(58, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 9/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-15 15:44:27'),
(59, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 9/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-15 15:44:27'),
(60, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 9/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-15 15:44:27'),
(61, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 9/2025.', NULL, NULL, 1, '2025-12-15 15:44:27'),
(62, 2, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"ReactJS 2025\".', 34, NULL, 1, '2025-12-22 12:34:42'),
(63, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 34, NULL, 1, '2025-12-22 12:34:42'),
(64, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 34, NULL, 0, '2025-12-22 12:34:42'),
(65, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 34, NULL, 0, '2025-12-22 12:34:42'),
(66, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 34, NULL, 0, '2025-12-22 12:34:42'),
(67, 7, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"SE 101_Tesst_02\".', 58, NULL, 0, '2025-12-22 12:34:42'),
(68, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 58, NULL, 1, '2025-12-22 12:34:42'),
(69, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 58, NULL, 0, '2025-12-22 12:34:42'),
(70, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 58, NULL, 0, '2025-12-22 12:34:42'),
(71, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 58, NULL, 0, '2025-12-22 12:34:42'),
(72, 2, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"ReactJs 2025 - Test - 1\".', 83, NULL, 1, '2025-12-22 12:34:42'),
(73, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJs 2025 - Test - 1\".', 83, NULL, 1, '2025-12-22 12:34:42'),
(74, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJs 2025 - Test - 1\".', 83, NULL, 0, '2025-12-22 12:34:42'),
(75, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJs 2025 - Test - 1\".', 83, NULL, 0, '2025-12-22 12:34:42'),
(76, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJs 2025 - Test - 1\".', 83, NULL, 0, '2025-12-22 12:34:42'),
(77, 2, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025\".', 94, NULL, 1, '2025-12-22 12:34:42'),
(78, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 94, NULL, 1, '2025-12-22 12:34:42'),
(79, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 94, NULL, 0, '2025-12-22 12:34:42'),
(80, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 94, NULL, 0, '2025-12-22 12:34:42'),
(81, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 94, NULL, 0, '2025-12-22 12:34:42'),
(82, 24, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025_Test\".', 144, NULL, 0, '2025-12-22 12:34:42'),
(83, 24, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025_Test_2\".', 168, NULL, 0, '2025-12-22 12:34:42'),
(84, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025_Test_2\".', 168, NULL, 1, '2025-12-22 12:34:42'),
(85, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025_Test_2\".', 168, NULL, 0, '2025-12-22 12:34:42'),
(86, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025_Test_2\".', 168, NULL, 0, '2025-12-22 12:34:42'),
(87, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025_Test_2\".', 168, NULL, 0, '2025-12-22 12:34:42'),
(88, 24, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025_Test\".', 192, NULL, 0, '2025-12-22 12:34:42'),
(89, 7, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"SE 101_Tesst_02\".', 216, NULL, 0, '2025-12-22 12:34:42'),
(90, 1, 'today_class', '📊 Lịch Học Hôm Nay', 'Hôm nay có 8 buổi học diễn ra.', NULL, NULL, 1, '2025-12-22 12:34:42'),
(91, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 8/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-22 12:40:41'),
(92, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 8/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:40:41'),
(93, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 8/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:40:41'),
(94, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 8/2025.', NULL, NULL, 1, '2025-12-22 12:40:41'),
(95, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 7/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-22 12:40:42'),
(96, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 7/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:40:42'),
(97, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 7/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:40:42'),
(98, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 7/2025.', NULL, NULL, 1, '2025-12-22 12:40:42'),
(99, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 6/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-22 12:42:15'),
(100, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 6/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:42:15'),
(101, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 6/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:42:15'),
(102, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 6/2025.', NULL, NULL, 1, '2025-12-22 12:42:15'),
(103, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 5/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-22 12:42:16'),
(104, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 5/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:42:16'),
(105, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 5/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:42:16'),
(106, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 5/2025.', NULL, NULL, 1, '2025-12-22 12:42:16'),
(107, 2, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 4/2025 của bạn đã được cập nhật.', NULL, NULL, 1, '2025-12-22 12:42:16'),
(108, 7, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 4/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:42:16'),
(109, 24, 'salary_released', '💰 Lương Tháng Đã Được Tính', 'Lương tháng 4/2025 của bạn đã được cập nhật.', NULL, NULL, 0, '2025-12-22 12:42:16'),
(110, 1, 'salary_released', '📊 Hoàn Tất Tính Lương', 'Hệ thống đã tính xong lương giáo viên tháng 4/2025.', NULL, NULL, 1, '2025-12-22 12:42:16'),
(111, 2, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"ReactJS 2025\".', 36, NULL, 0, '2025-12-26 15:00:32'),
(112, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 36, NULL, 0, '2025-12-26 15:00:32'),
(113, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 36, NULL, 0, '2025-12-26 15:00:32'),
(114, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 36, NULL, 0, '2025-12-26 15:00:32'),
(115, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"ReactJS 2025\".', 36, NULL, 0, '2025-12-26 15:00:32'),
(116, 7, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"SE 101_Tesst_02\".', 60, NULL, 0, '2025-12-26 15:00:32'),
(117, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 60, NULL, 0, '2025-12-26 15:00:32'),
(118, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 60, NULL, 0, '2025-12-26 15:00:32'),
(119, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 60, NULL, 0, '2025-12-26 15:00:32'),
(120, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"SE 101_Tesst_02\".', 60, NULL, 0, '2025-12-26 15:00:32'),
(121, 2, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025\".', 96, NULL, 0, '2025-12-26 15:00:32'),
(122, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 96, NULL, 0, '2025-12-26 15:00:32'),
(123, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 96, NULL, 0, '2025-12-26 15:00:32'),
(124, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 96, NULL, 0, '2025-12-26 15:00:32'),
(125, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025\".', 96, NULL, 0, '2025-12-26 15:00:32'),
(126, 24, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025_Test\".', 146, NULL, 0, '2025-12-26 15:00:32'),
(127, 24, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025_Test_2\".', 170, NULL, 0, '2025-12-26 15:00:32'),
(128, 3, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025_Test_2\".', 170, NULL, 0, '2025-12-26 15:00:32'),
(129, 4, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025_Test_2\".', 170, NULL, 0, '2025-12-26 15:00:32'),
(130, 5, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025_Test_2\".', 170, NULL, 0, '2025-12-26 15:00:32'),
(131, 6, 'today_class', '📘 Hôm Nay Có Buổi Học', 'Hôm nay bạn có buổi học lớp \"NextJS 2025_Test_2\".', 170, NULL, 0, '2025-12-26 15:00:32'),
(132, 24, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"NextJS 2025_Test\".', 194, NULL, 0, '2025-12-26 15:00:32'),
(133, 7, 'today_class', '📚 Hôm Nay Có Buổi Dạy', 'Hôm nay bạn có buổi dạy lớp \"SE 101_Tesst_02\".', 218, NULL, 0, '2025-12-26 15:00:32'),
(134, 1, 'today_class', '📊 Lịch Học Hôm Nay', 'Hôm nay có 7 buổi học diễn ra.', NULL, NULL, 1, '2025-12-26 15:00:32');

-- --------------------------------------------------------

--
-- Table structure for table `teacher_salaries`
--

CREATE TABLE `teacher_salaries` (
  `id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `month` tinyint(4) NOT NULL,
  `year` smallint(6) NOT NULL,
  `rate_per_session` decimal(10,2) DEFAULT 200000.00,
  `substitute_coefficient` decimal(4,2) DEFAULT 1.20,
  `makeup_coefficient` decimal(4,2) DEFAULT 1.20,
  `total_sessions` int(11) DEFAULT 0,
  `total_makeup_sessions` int(11) DEFAULT 0,
  `total_substitute_sessions` int(11) DEFAULT 0,
  `total_salary` decimal(15,2) DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `teacher_salaries`
--

INSERT INTO `teacher_salaries` (`id`, `teacher_id`, `month`, `year`, `rate_per_session`, `substitute_coefficient`, `makeup_coefficient`, `total_sessions`, `total_makeup_sessions`, `total_substitute_sessions`, `total_salary`, `created_at`, `updated_at`) VALUES
(1, 2, 11, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-11-27 19:04:39', '2025-12-22 16:37:49'),
(3, 7, 11, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-11-27 19:04:39', '2025-12-22 16:37:49'),
(7, 24, 11, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-01 12:58:37', '2025-12-22 16:37:49'),
(15, 2, 12, 2025, 200000.00, 1.20, 1.20, 6, 0, 0, 1200000.00, '2025-12-01 14:51:31', '2025-12-26 15:18:43'),
(17, 7, 12, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-01 14:51:31', '2025-12-26 15:18:43'),
(19, 24, 12, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-01 14:51:31', '2025-12-26 15:18:43'),
(159, 2, 10, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:08', '2025-12-22 16:37:49'),
(161, 7, 10, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:08', '2025-12-22 16:37:49'),
(163, 24, 10, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:08', '2025-12-22 16:37:49'),
(165, 2, 9, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:09', '2025-12-22 16:37:49'),
(167, 7, 9, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:09', '2025-12-22 16:37:49'),
(169, 24, 9, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:09', '2025-12-22 16:37:49'),
(171, 2, 8, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:10', '2025-12-22 16:37:49'),
(173, 7, 8, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:10', '2025-12-22 16:37:49'),
(175, 24, 8, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:10', '2025-12-22 16:37:49'),
(177, 2, 7, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:11', '2025-12-22 16:37:49'),
(179, 7, 7, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:11', '2025-12-22 16:37:49'),
(181, 24, 7, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:11', '2025-12-22 16:37:49'),
(183, 2, 6, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:11', '2025-12-22 16:37:49'),
(185, 7, 6, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:11', '2025-12-22 16:37:49'),
(187, 24, 6, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:11', '2025-12-22 16:37:49'),
(189, 2, 5, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:12', '2025-12-22 16:37:49'),
(191, 7, 5, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:12', '2025-12-22 16:37:49'),
(193, 24, 5, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:12', '2025-12-22 16:37:49'),
(195, 2, 4, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:13', '2025-12-22 16:37:49'),
(197, 7, 4, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:13', '2025-12-22 16:37:49'),
(199, 24, 4, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-06 16:31:13', '2025-12-22 16:37:49'),
(456, 2, 3, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:51', '2025-12-22 16:37:49'),
(458, 7, 3, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:51', '2025-12-22 16:37:49'),
(460, 24, 3, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:51', '2025-12-22 16:37:49'),
(462, 2, 2, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:51', '2025-12-22 16:37:49'),
(464, 7, 2, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:51', '2025-12-22 16:37:49'),
(466, 24, 2, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:51', '2025-12-22 16:37:49'),
(468, 2, 1, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(470, 7, 1, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(472, 24, 1, 2025, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(474, 2, 12, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(476, 7, 12, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(478, 24, 12, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(480, 2, 11, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(482, 7, 11, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(484, 24, 11, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(486, 2, 10, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(488, 7, 10, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(490, 24, 10, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:52', '2025-12-22 16:37:49'),
(492, 2, 9, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(494, 7, 9, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(496, 24, 9, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(498, 2, 8, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(500, 7, 8, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(502, 24, 8, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(504, 2, 7, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(506, 7, 7, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(508, 24, 7, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(510, 2, 6, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(512, 7, 6, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(514, 24, 6, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(516, 2, 5, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(518, 7, 5, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(520, 24, 5, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:53', '2025-12-22 16:37:49'),
(522, 2, 4, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(524, 7, 4, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(526, 24, 4, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(528, 2, 3, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(530, 7, 3, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(532, 24, 3, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(534, 2, 2, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(536, 7, 2, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(538, 24, 2, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(540, 2, 1, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(542, 7, 1, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(544, 24, 1, 2024, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:54', '2025-12-22 16:37:49'),
(546, 2, 12, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(548, 7, 12, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(550, 24, 12, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(552, 2, 11, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(554, 7, 11, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(556, 24, 11, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(558, 2, 10, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(560, 7, 10, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(562, 24, 10, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(564, 2, 9, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(566, 7, 9, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(568, 24, 9, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(570, 2, 8, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(572, 7, 8, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(574, 24, 8, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:55', '2025-12-22 16:37:49'),
(576, 2, 7, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(578, 7, 7, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(580, 24, 7, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(582, 2, 6, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(584, 7, 6, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(586, 24, 6, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(588, 2, 5, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(590, 7, 5, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(592, 24, 5, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(594, 2, 4, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(596, 7, 4, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(598, 24, 4, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(600, 2, 3, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(602, 7, 3, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(604, 24, 3, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(606, 2, 2, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(608, 7, 2, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49'),
(610, 24, 2, 2023, 200000.00, 1.20, 1.20, 0, 0, 0, 0.00, '2025-12-09 15:27:56', '2025-12-22 16:37:49');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `user_type` enum('student','teacher','admin') NOT NULL DEFAULT 'student',
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `is_online` tinyint(1) DEFAULT 0,
  `last_seen` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `user_type`, `first_name`, `last_name`, `avatar`, `email`, `password`, `phone_number`, `address`, `date_of_birth`, `is_online`, `last_seen`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'Trần', 'Gia Huy', 'user-1.png', 'giahuy14022003@gmail.com', '$2b$10$7KYNqk4qtiFQYOMp6s5ByOBLnyP8soW.smNB8tMq2NluXs4/tpI.2', '0896502235', '99/5 KP2A Đông Hưng Thuận Quận 12', '2003-02-14', 1, '2025-12-26 22:19:30', '2025-11-27 17:57:01', '2025-12-26 15:19:30'),
(2, 'teacher', 'Nguyễn Thị', ' Ngọc Châu', 'user-2.png', 'Ngocchau25032004@gmail.com', '$2b$10$iVRYeeUX8I/piXSbMYj6IuzKFAEYXXMlKeN6OffyvycJjiRBN7ESK', '0386025034', '383/3 Quang Trung P10 Q.Gò Vấp', '2004-03-25', 0, '2025-12-22 20:16:47', '2025-10-30 16:09:18', '2025-12-22 13:16:47'),
(3, 'student', 'Lê ', 'Gia Huy', NULL, 'student1@gmail.com', '$2b$10$e6otxZbKxvOq0I4ZxwjgKOJSP5G3.IsQ6ZVu/mDWw1MiCJvHlG6Ta', '0975910133', '399 Quang Trung P10 Q.Gò Vấp', '2004-05-21', 0, '2025-12-26 22:02:01', '2025-10-30 16:10:23', '2025-12-26 15:02:01'),
(4, 'student', 'Nguyễn', 'Ngọc Duy', NULL, 'student2@gmail.com', '$2b$10$nSP6RJzHe78J0CgiUqH7zOUt4.nRcNEYHtis/b0cTVIzKHXueYDQK', '0325929729', '292 Lê Văn Thọ P11 Q.Gò Vấp', '2004-01-11', 0, NULL, '2025-10-30 16:10:46', '2025-10-30 16:15:23'),
(5, 'student', 'Trần ', 'Thanh Sang', NULL, 'student3@gmail.com', '$2b$10$BiXDKMw33j7coXNLTLsF3.j4D4KPuKZjLl7HpvX6u20wvHaYO8SlW', '0563940234', '419 Bùi Quang Là P12 Q.Gò Vấp', '2004-06-28', 0, NULL, '2025-10-30 16:10:57', '2025-10-30 16:17:06'),
(6, 'student', 'Nguyễn', 'Văn A', NULL, 'student4@gmail.com', '$2b$10$lXXDWF/YmLcKJ84wwL93X.9OZVxdWb9A533hmQzyK4K9F2O9u6BLi', '0764632739', 'Address Test', '2002-12-11', 0, NULL, '2025-10-30 16:11:09', '2025-10-30 16:18:06'),
(7, 'teacher', 'Nguyễn', 'Văn B', NULL, 'teacher1@gmail.com', '$2b$10$ZT7ANcb1JTGqcEGajgBb4uPsRKdN9zuACXZDPyGOc9DiwA8Dcir3e', '0703361400', '450 Bùi Quang Là P12 Q.Gò Vấp', '1998-10-26', 0, '2025-12-15 20:57:44', '2025-10-30 16:50:42', '2025-12-15 13:57:44'),
(24, 'teacher', 'Lê', 'Văn Tèo', NULL, 'teacher2@gmail.com', '$2b$10$VESCm8yfYHzgunkPGVQZeufBe1rMPn1DpcgRkVq3dqi98qK9yLBtS', '0703361400', '12/ Street A / City B', '2001-01-01', 0, '2025-11-29 00:03:56', '2025-11-28 14:37:15', '2025-11-28 17:03:56'),
(194, 'student', 'Nguyễn', 'Hoài An', NULL, 'student5@gmail.com', '$2b$10$o.Y99XSNHYgJtynp8JPc7ugLS/16P1mV.JFsXEMuK.TSA/.tgzo4W', '0975910133', '99/5 KP2A Đông Hưng Thuận Quận 12', '2004-02-25', 0, '2025-12-26 22:10:10', '2025-12-26 15:08:00', '2025-12-26 15:10:10'),
(195, 'student', 'Huỳnh', 'Tấn Phát', NULL, 'student6@gmail.com', '$2b$10$sckRFRA2pM5aPVyzZ4j5JOvVv8Ut7gb74t.OEU115UAT6FJQjeyse', '0896502235', '99/5 KP2A Đông Hưng Thuận Quận 12', '2003-02-06', 0, '2025-12-26 22:11:34', '2025-12-26 15:10:42', '2025-12-26 15:11:34');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `attendance`
--
ALTER TABLE `attendance`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_attendance` (`session_id`,`student_id`),
  ADD KEY `student_id` (`student_id`);

--
-- Indexes for table `class_sessions`
--
ALTER TABLE `class_sessions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_class_session` (`class_id`,`session_date`,`start_time`),
  ADD KEY `substitute_teacher_id` (`substitute_teacher_id`);

--
-- Indexes for table `course_classes`
--
ALTER TABLE `course_classes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `teacher_id` (`teacher_id`);

--
-- Indexes for table `enrollments`
--
ALTER TABLE `enrollments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_id` (`student_id`),
  ADD KEY `class_id` (`class_id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_read` (`user_id`,`is_read`);

--
-- Indexes for table `teacher_salaries`
--
ALTER TABLE `teacher_salaries`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_teacher_salary` (`teacher_id`,`month`,`year`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `attendance`
--
ALTER TABLE `attendance`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=84;

--
-- AUTO_INCREMENT for table `class_sessions`
--
ALTER TABLE `class_sessions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=238;

--
-- AUTO_INCREMENT for table `course_classes`
--
ALTER TABLE `course_classes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `enrollments`
--
ALTER TABLE `enrollments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=135;

--
-- AUTO_INCREMENT for table `teacher_salaries`
--
ALTER TABLE `teacher_salaries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1381;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=196;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `attendance`
--
ALTER TABLE `attendance`
  ADD CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`session_id`) REFERENCES `class_sessions` (`id`),
  ADD CONSTRAINT `attendance_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `class_sessions`
--
ALTER TABLE `class_sessions`
  ADD CONSTRAINT `class_sessions_ibfk_1` FOREIGN KEY (`class_id`) REFERENCES `course_classes` (`id`),
  ADD CONSTRAINT `class_sessions_ibfk_2` FOREIGN KEY (`substitute_teacher_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `course_classes`
--
ALTER TABLE `course_classes`
  ADD CONSTRAINT `course_classes_ibfk_1` FOREIGN KEY (`teacher_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `enrollments`
--
ALTER TABLE `enrollments`
  ADD CONSTRAINT `enrollments_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `enrollments_ibfk_2` FOREIGN KEY (`class_id`) REFERENCES `course_classes` (`id`);

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `teacher_salaries`
--
ALTER TABLE `teacher_salaries`
  ADD CONSTRAINT `teacher_salaries_ibfk_1` FOREIGN KEY (`teacher_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
