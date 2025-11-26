import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import CityDashboard from './components/CityDashboard';
import BahiaMap from './components/BahiaMap';
import { getProcessedData } from './services/dataService';
import { CitySummary } from './types';
import { Activity, MapPin, Trophy, Droplets, Waves, ArrowRight, DollarSign, LayoutList, TrendingDown, Info } from 'lucide-react';

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
};

const formatNumber = (val: number) => {
  return new Intl.NumberFormat('pt-BR').format(val);
};

function App() {
  const [data, setData] = useState<CitySummary[]>([]);
  const [selectedCity, setSelectedCity] = useState<CitySummary | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [rankingTab, setRankingTab] = useState<'general' | 'water' | 'sewage' | 'investment' | 'expenses'>('general');

  useEffect(() => {
    // Simulate initial data loading
    const loadData = () => {
      try {
        const processed = getProcessedData();
        setData(processed);
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const handleSelectCity = (cityName: string) => {
    const city = data.find(c => c.city === cityName);
    if (city) {
      setSelectedCity(city);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleClearSelection = () => {
    setSelectedCity(null);
    setSearchTerm('');
  };

  // Get sorted data based on active tab
  const getSortedData = () => {
    const sorted = [...data];
    switch (rankingTab) {
      case 'water':
        return sorted.sort((a, b) => b.currentWaterCoverage - a.currentWaterCoverage);
      case 'sewage':
        return sorted.sort((a, b) => b.currentSewageCoverage - a.currentSewageCoverage);
      case 'investment':
        return sorted.sort((a, b) => b.totalInvestment - a.totalInvestment);
      case 'expenses':
        return sorted.sort((a, b) => b.totalExpenses - a.totalExpenses);
      default: // general
        return sorted.sort((a, b) => b.score - a.score);
    }
  };

  const displayedRankings = getSortedData().slice(0, 100);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-400">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f8fafc]">
      <Hero 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        onSelectCity={handleSelectCity}
        cityList={data.map(c => c.city)}
      />

      <main className="flex-grow -mt-24 z-20 relative px-4 md:px-8 pb-12">
        <div className="max-w-6xl mx-auto">
          {selectedCity ? (
            <CityDashboard 
              data={selectedCity} 
              stateData={data} 
              onBack={handleClearSelection} 
            />
          ) : (
            <div className="space-y-8">
              {/* Intro Cards - Official State Data */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-700">
                {/* Water Stats */}
                <div className="bg-white p-8 rounded-3xl shadow-lg shadow-blue-100/50 border border-slate-100 relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity transform group-hover:scale-110 duration-500">
                    <Droplets className="w-48 h-48 text-blue-600" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
                        <Droplets className="w-7 h-7" />
                      </div>
                      <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Bahia</span>
                    </div>
                    
                    <div className="flex flex-col gap-1 mb-2">
                      <h3 className="text-5xl font-black text-slate-900 tracking-tight">96,9%</h3>
                      <p className="text-lg font-medium text-blue-600">Atendimento de Água</p>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-3">
                      <span className="text-3xl font-bold text-slate-700">404</span>
                      <span className="text-sm text-slate-500 font-medium leading-tight">Municípios com<br/>atendimento registrado</span>
                    </div>
                  </div>
                </div>

                {/* Sewage Stats */}
                <div className="bg-white p-8 rounded-3xl shadow-lg shadow-amber-100/50 border border-slate-100 relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity transform group-hover:scale-110 duration-500">
                    <Waves className="w-48 h-48 text-amber-600" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">
                        <Waves className="w-7 h-7" />
                      </div>
                      <span className="bg-amber-50 text-amber-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Bahia</span>
                    </div>
                    
                    <div className="flex flex-col gap-1 mb-2">
                      <h3 className="text-5xl font-black text-slate-900 tracking-tight">41,7%</h3>
                      <p className="text-lg font-medium text-amber-600">Atendimento de Esgoto</p>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-3">
                      <span className="text-3xl font-bold text-slate-700">174</span>
                      <span className="text-sm text-slate-500 font-medium leading-tight">Municípios com<br/>atendimento registrado</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="animate-in slide-in-from-bottom-10 duration-700 delay-100">
                <BahiaMap data={data} onSelectCity={handleSelectCity} />
              </div>

              {/* Ranking Section */}
              <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden animate-in slide-in-from-bottom-12 duration-700 delay-200">
                <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:justify-between md:items-center bg-slate-50/50 gap-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                      <Trophy className="w-6 h-6 text-yellow-500" />
                      Ranking do Saneamento
                    </h2>
                    <p className="text-slate-500 mt-1">Classificação dos municípios por categoria.</p>
                  </div>

                  {/* Ranking Tabs */}
                  <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
                    <button
                      onClick={() => setRankingTab('general')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                        rankingTab === 'general' 
                          ? 'bg-slate-800 text-white shadow-md' 
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      Geral
                    </button>
                    <button
                      onClick={() => setRankingTab('water')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                        rankingTab === 'water' 
                          ? 'bg-blue-500 text-white shadow-md' 
                          : 'text-slate-500 hover:bg-blue-50 hover:text-blue-600'
                      }`}
                    >
                      <Droplets className="w-4 h-4" />
                      Água
                    </button>
                    <button
                      onClick={() => setRankingTab('sewage')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                        rankingTab === 'sewage' 
                          ? 'bg-amber-500 text-white shadow-md' 
                          : 'text-slate-500 hover:bg-amber-50 hover:text-amber-600'
                      }`}
                    >
                      <Waves className="w-4 h-4" />
                      Esgoto
                    </button>
                    <button
                      onClick={() => setRankingTab('investment')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                        rankingTab === 'investment' 
                          ? 'bg-emerald-500 text-white shadow-md' 
                          : 'text-slate-500 hover:bg-emerald-50 hover:text-emerald-600'
                      }`}
                    >
                      <DollarSign className="w-4 h-4" />
                      Investimentos
                    </button>
                    <button
                      onClick={() => setRankingTab('expenses')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                        rankingTab === 'expenses' 
                          ? 'bg-rose-500 text-white shadow-md' 
                          : 'text-slate-500 hover:bg-rose-50 hover:text-rose-600'
                      }`}
                    >
                      <TrendingDown className="w-4 h-4" />
                      Despesas
                    </button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-white text-slate-400 font-semibold text-xs uppercase tracking-wider border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-5">Posição</th>
                        <th className="px-6 py-5">Município</th>
                        
                        {/* Dynamic Columns based on Tab */}
                        {rankingTab === 'general' && (
                          <>
                            <th className="px-6 py-5 text-right">Nota Geral</th>
                            <th className="px-6 py-5 text-right">População (2022)</th>
                            <th className="px-6 py-5 text-center">Água</th>
                            <th className="px-6 py-5 text-center">Esgoto</th>
                          </>
                        )}
                        {rankingTab === 'water' && (
                          <>
                            <th className="px-6 py-5 text-right">Cobertura de Água</th>
                            <th className="px-6 py-5 text-center">Esgoto</th>
                            <th className="px-6 py-5 text-center">Nota Geral</th>
                          </>
                        )}
                        {rankingTab === 'sewage' && (
                          <>
                            <th className="px-6 py-5 text-right">Cobertura de Esgoto</th>
                            <th className="px-6 py-5 text-center">Água</th>
                            <th className="px-6 py-5 text-center">Nota Geral</th>
                          </>
                        )}
                        {rankingTab === 'investment' && (
                          <>
                            <th className="px-6 py-5 text-right">Investimento Total</th>
                            <th className="px-6 py-5 text-right">Per Capita</th>
                            <th className="px-6 py-5 text-center">Água</th>
                            <th className="px-6 py-5 text-center">Esgoto</th>
                          </>
                        )}
                        {rankingTab === 'expenses' && (
                          <>
                            <th className="px-6 py-5 text-right">Despesas Totais (Ano Ref.)</th>
                            <th className="px-6 py-5 text-center">Água</th>
                            <th className="px-6 py-5 text-center">Esgoto</th>
                          </>
                        )}
                        
                        <th className="px-6 py-5"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {displayedRankings.map((city, index) => (
                        <tr 
                          key={city.city} 
                          className="hover:bg-slate-50 transition-all cursor-pointer group"
                          onClick={() => handleSelectCity(city.city)}
                        >
                          <td className="px-6 py-4">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                              index < 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {index + 1}
                            </div>
                          </td>
                          <td className="px-6 py-4 font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                            {city.city}
                          </td>

                          {/* Render Cells based on Tab */}
                          
                          {/* GENERAL */}
                          {rankingTab === 'general' && (
                            <>
                              <td className="px-6 py-4 text-right font-bold text-slate-900 text-lg">
                                {city.score.toFixed(1)}
                              </td>
                              <td className="px-6 py-4 text-right text-slate-500 font-medium">
                                {city.population > 0 ? formatNumber(city.population) : '-'}
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.currentWaterCoverage.toFixed(1)}%
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.currentSewageCoverage.toFixed(1)}%
                              </td>
                            </>
                          )}

                          {/* WATER */}
                          {rankingTab === 'water' && (
                            <>
                              <td className="px-6 py-4 text-right">
                                <span className="font-bold text-blue-600 text-lg">{city.currentWaterCoverage.toFixed(1)}%</span>
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.currentSewageCoverage.toFixed(1)}%
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.score.toFixed(1)}
                              </td>
                            </>
                          )}

                          {/* SEWAGE */}
                          {rankingTab === 'sewage' && (
                            <>
                              <td className="px-6 py-4 text-right">
                                <span className="font-bold text-amber-600 text-lg">{city.currentSewageCoverage.toFixed(1)}%</span>
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.currentWaterCoverage.toFixed(1)}%
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.score.toFixed(1)}
                              </td>
                            </>
                          )}

                          {/* INVESTMENT */}
                          {rankingTab === 'investment' && (
                            <>
                              <td className="px-6 py-4 text-right">
                                <span className="font-bold text-emerald-600 text-lg">{formatCurrency(city.totalInvestment)}</span>
                              </td>
                              <td className="px-6 py-4 text-right text-emerald-600 font-medium">
                                {formatCurrency(city.investmentPerCapita)}
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.currentWaterCoverage.toFixed(1)}%
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.currentSewageCoverage.toFixed(1)}%
                              </td>
                            </>
                          )}

                          {/* EXPENSES */}
                          {rankingTab === 'expenses' && (
                            <>
                              <td className="px-6 py-4 text-right">
                                <span className="font-bold text-rose-600 text-lg">{formatCurrency(city.totalExpenses)}</span>
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.currentWaterCoverage.toFixed(1)}%
                              </td>
                              <td className="px-6 py-4 text-center text-slate-500 font-medium">
                                {city.currentSewageCoverage.toFixed(1)}%
                              </td>
                            </>
                          )}

                          <td className="px-6 py-4 text-right text-slate-300 group-hover:text-blue-500 transition-colors">
                            <ArrowRight className="w-5 h-5 inline-block" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-4 bg-slate-50 text-center border-t border-slate-100">
                  <p className="text-xs text-slate-400">Exibindo os top 100 municípios. Use a busca para encontrar outros.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-100 py-12 mt-12">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center">
          <p className="text-slate-400 text-sm mb-8">© {new Date().getFullYear()} SaneaCheck Bahia. Dados baseados nos relatórios do SNIS.</p>
          
          <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 max-w-2xl w-full">
            <div className="flex items-center justify-center gap-2 mb-3 text-blue-800">
              <Info className="w-4 h-4" />
              <h3 className="font-bold text-sm uppercase tracking-wide">Nota Técnica: Dados de 2023 (SINISA)</h3>
            </div>
            <p className="text-slate-600 text-xs mb-4">
              Para o ano de referência 2023, os dados foram migrados para o Sistema Nacional de Informações em Saneamento Básico (SINISA), resultando na seguinte equivalência de códigos:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs font-mono text-slate-500">
              <div className="bg-white px-3 py-2 rounded border border-blue-100/50 shadow-sm">
                <span className="font-bold text-slate-700">FN015</span> → GFI2008
              </div>
              <div className="bg-white px-3 py-2 rounded border border-blue-100/50 shadow-sm">
                <span className="font-bold text-slate-700">IN055</span> → IAG0001
              </div>
              <div className="bg-white px-3 py-2 rounded border border-blue-100/50 shadow-sm">
                <span className="font-bold text-slate-700">IN056</span> → IES0001
              </div>
              <div className="bg-white px-3 py-2 rounded border border-blue-100/50 shadow-sm">
                <span className="font-bold text-slate-700">FN023</span> → GFI2024
              </div>
              <div className="bg-white px-3 py-2 rounded border border-blue-100/50 shadow-sm">
                <span className="font-bold text-slate-700">FN024</span> → GFI2124
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
