'use client';
import { FC, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { wrap } from 'popmotion';
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi';
import { IoCloseCircle } from 'react-icons/io5';
import styles from './MaximizeImages.module.css';

const variants = {
	enter: (direction: number) => {
		return {
			x: direction > 0 ? 1000 : -1000,
			opacity: 0,
		};
	},
	center: {
		zIndex: 1,
		x: 0,
		opacity: 1,
	},
	exit: (direction: number) => {
		return {
			zIndex: 0,
			x: direction < 0 ? 1000 : -1000,
			opacity: 0,
		};
	},
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
	return Math.abs(offset) * velocity;
};

const MaximizeImages: FC<{ images: any[] }> = ({ images }) => {
	const [[page, direction], setPage] = useState([0, 0]);

	const imageIndex = wrap(0, images.length, page);

	const paginate = (newDirection: number) => {
		setPage([page + newDirection, newDirection]);
	};

	return (
		<section className={styles.MaxContainer}>
			<aside className={styles.TopContentWrapper}>
				{/* <IoCloseCircle size={28} onClick={() => setModal(false)} /> */}
				<AnimatePresence initial={false} custom={direction}>
					<motion.img
						className={styles.TopContentImageContainerInModal}
						key={page}
						custom={direction}
						variants={variants}
						initial='enter'
						animate='center'
						exit='exit'
						src={images[imageIndex]}
						transition={{
							x: { type: 'spring', stiffness: 300, damping: 30 },
							opacity: { duration: 0.6 },
						}}
						drag='x'
						dragConstraints={{ left: 0, right: 0 }}
						dragElastic={1}
						onDragEnd={(e, { offset, velocity }) => {
							const swipe = swipePower(offset.x, velocity.x);

							if (swipe < -swipeConfidenceThreshold) {
								paginate(1);
							} else if (swipe > swipeConfidenceThreshold) {
								paginate(-1);
							}
						}}
					/>
				</AnimatePresence>
			</aside>
			<div className={styles.ButtonsContainer}>
				<div className={styles.Button} onClick={() => paginate(-1)}>
					<BiChevronLeft size={28} />
				</div>
				<span>
					<span>{imageIndex + 1}</span> / {images.length}
				</span>
				<div className={styles.Button} onClick={() => paginate(1)}>
					<BiChevronRight size={28} />
				</div>
			</div>
		</section>
	);
};

export default MaximizeImages;
