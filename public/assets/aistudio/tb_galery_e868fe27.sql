-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 25, 2022 at 08:54 AM
-- Server version: 10.4.24-MariaDB
-- PHP Version: 8.1.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_file`
--

-- --------------------------------------------------------

--
-- Table structure for table `tb_galery`
--

CREATE TABLE `tb_galery` (
  `id` int(100) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `tempat` varchar(255) NOT NULL,
  `alamat` varchar(100) NOT NULL,
  `pelanggan` varchar(100) NOT NULL,
  `waktu` date NOT NULL,
  `file` varchar(100) NOT NULL,
  `lotitude` varchar(50) NOT NULL,
  `longitude` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `tb_galery`
--

INSERT INTO `tb_galery` (`id`, `nama`, `tempat`, `alamat`, `pelanggan`, `waktu`, `file`, `lotitude`, `longitude`) VALUES
(116, 'Mahmuda', 'Sales Agent Activity DBS Witel Samarinda 12 Juli 2022', '', '', '2022-07-24', '1658660878.png', '', ''),
(118, 'mahmuda', 'informatika', 'gunung kelua', 'arif', '2022-08-23', '1661238338.png', '-0.4676526118536405', '117.1572074941625');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `tb_galery`
--
ALTER TABLE `tb_galery`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `tb_galery`
--
ALTER TABLE `tb_galery`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=119;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
