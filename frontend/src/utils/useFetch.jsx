import { useState, useEffect } from "react"

export function useFetch(url) {
	const [data, setData] = useState(null)
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState(false)

	useEffect(() => {
		if (!url) return
		setIsLoading(true)
		async function fetchData() {
			try {
				const response = await fetch(url,{
					headers:{
						"Content-Type": "application/json",
						Accept: "application/json"
					}
				})
				const responseData = await response.json()
				setData(responseData)
			} catch (err) {
				console.log(err)
				setError(true)
			} finally {
				setIsLoading(false)
			}
		}
		fetchData()
	}, [url])
	return { isLoading, data, error }
}


