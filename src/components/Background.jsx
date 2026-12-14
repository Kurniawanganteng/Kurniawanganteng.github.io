import React, { useEffect, useRef } from "react"

const AnimatedBackground = () => {
	const blobRefs = useRef([])
	const initialPositions = [
		{ x: -4, y: 0 },
		{ x: -4, y: 0 },
		{ x: 20, y: -8 },
		{ x: 20, y: -8 },
	]

	useEffect(() => {
		let ticking = false // Cegah infinite RAF loop

		const handleScroll = () => {
			if (ticking) return // Jika sudah ada RAF yang pending, skip
			
			ticking = true
			requestAnimationFrame(() => {
				const newScroll = window.pageYOffset

				blobRefs.current.forEach((blob, index) => {
					if (!blob) return
					const initialPos = initialPositions[index]

					// Pergerakan horizontal dan vertikal berdasarkan scroll
					const xOffset = Math.sin(newScroll / 100 + index * 0.5) * 340
					const yOffset = Math.cos(newScroll / 100 + index * 0.5) * 40

					const x = initialPos.x + xOffset
					const y = initialPos.y + yOffset

					// Terapkan transform dengan transisi smooth
					blob.style.transform = `translate(${x}px, ${y}px)`
					blob.style.transition = "transform 1.4s ease-out"
				})

				ticking = false // Reset flag setelah frame selesai
			})
		}

		window.addEventListener("scroll", handleScroll, { passive: true })
		return () => {
			window.removeEventListener("scroll", handleScroll)
		}
	}, [])

	return (
		<div className="fixed inset-0 bg-[#060913]">
			<div className="absolute inset-0">
				<div
					ref={(ref) => (blobRefs.current[0] = ref)}
					className="absolute top-0 -left-4 md:w-96 md:h-96 w-72 h-72 bg-sky-500 rounded-full mix-blend-screen filter blur-[140px] opacity-25 md:opacity-15"></div>
				<div
					ref={(ref) => (blobRefs.current[1] = ref)}
					className="absolute top-0 -right-4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-screen filter blur-[140px] opacity-20 md:opacity-15 hidden sm:block"></div>
				<div
					ref={(ref) => (blobRefs.current[2] = ref)}
					className="absolute -bottom-8 left-[-40%] md:left-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-[140px] opacity-25 md:opacity-15"></div>
				<div
					ref={(ref) => (blobRefs.current[3] = ref)}
					className="absolute -bottom-10 right-20 w-96 h-96 bg-teal-400 rounded-full mix-blend-screen filter blur-[140px] opacity-15 md:opacity-10 hidden sm:block"></div>
			</div>
			<div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_65%,transparent_100%)]"></div>
		</div>
	)
}

export default AnimatedBackground
