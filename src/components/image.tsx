import type { ApiResponse } from "../types/resReq";
export default function Image(props: ApiResponse) {
    return (
        <a href={props.url} target="_blank">
            <div>
                <div className="h-50 w-56 overflow-hidden bg-white rounded-xl">
                    <img className="h-full w-full object-cover" src={props.download_url} alt={props.author} />
                </div>
                <h2 className="font-bold text-lg">{props.author}</h2>
            </div>
        </a>
    )
}