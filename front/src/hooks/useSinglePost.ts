import { useFetchData } from './useFetchData';
import { useParams } from 'react-router-dom';

export function useSinglePost(url: string) {
  const postData = useFetchData(url);
  const params = useParams();

  return postData.filter((data: any) => params.id === data.slug);
}
