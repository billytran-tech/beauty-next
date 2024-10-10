import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import { CustomerHero } from '@/components/home/customer-hero';
import { MerchantHero } from '@/components/home/merchant-hero';
import { MerchantInfoSection } from '@/components/home/merchant-info';
import { CustomerInfoSection } from '@/components/home/customer-info';
import { MerchantSolutions } from '@/components/home/merchant-solutions';
import { MerchantSetupSteps } from '@/components/home/merchant-steps';
import { MerchantCategories } from '@/components/home/merchant-categories';
import { HomeExploreCardsSection } from '@/components/home/explore-cards';
import { CustomerVirtualAssistantSection } from '@/components/home/customer-assistant-section.tsx';
import { SuavPartnerships } from '@/components/home/partnerships';
// import { CommunityCards } from '@/components/home/community-cards';
import { FAQSection } from '@/components/home/faq';
// import { SuavBanner } from '@/components/home/banner.tsx';
export default function Home() {
	return (
		// flex flex-col lg:flex-row lg:space-y-0 space-y-4 md:space-x-6
		<main className='flex flex-col xl:px-24 2xl:px-56 text-[#3b3c4b]'>
			<Tabs defaultValue='merchant' className=''>
				<TabsList className='bg-[#f7f7f7] h-10 sm:p-2 sm:h-14 sm:w-[400px]'>
					<TabsTrigger
						value='merchant'
						className='data-[state=active]:bg-white h-full sm:text-lg w-32 sm:w-full font-normal'
					>
						Provide<span className='font-semibold'>Service</span>
					</TabsTrigger>
					<TabsTrigger
						value='customer'
						className='data-[state=active]:bg-white h-full sm:text-lg w-32 sm:w-full font-normal'
					>
						Find<span className='font-semibold'>Stylist</span>
					</TabsTrigger>
				</TabsList>
				<TabsContent
					value='customer'
					className='space-y-16 md:space-y-24 lg:space-y-48 md:mt-10'
				>
					<CustomerHero />
					<CustomerInfoSection />
					<HomeExploreCardsSection />
					<CustomerVirtualAssistantSection />
					<MerchantCategories />
				</TabsContent>
				<TabsContent
					value='merchant'
					className='space-y-16 md:space-y-24 lg:space-y-48 md:mt-10'
				>
					<MerchantHero />
					<MerchantInfoSection />
					<MerchantSolutions />
					<MerchantSetupSteps />
					<MerchantCategories />
					<FAQSection />
				</TabsContent>
			</Tabs>
		</main>
	);
}
